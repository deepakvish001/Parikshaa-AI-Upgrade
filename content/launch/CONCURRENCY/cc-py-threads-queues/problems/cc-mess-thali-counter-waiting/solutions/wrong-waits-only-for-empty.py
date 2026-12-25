import os
import sys
import threading


class ThaliCounter:
    def __init__(self, cond):
        self.cond = cond
        self.left = 0

    def add(self, k):
        with self.cond:
            self.left += k
            self.cond.notify_all()

    def take(self, k):
        with self.cond:
            while self.left <= 0:
                self.cond.wait()
            self.left -= k


def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class StepCondition:
    """A Condition whose woken threads run only when the program gives them a turn."""

    def __init__(self):
        self.lock = threading.RLock()
        self.sleeping = []
        self.ready = []
        self.paused = threading.Event()

    def acquire(self, *args):
        return self.lock.acquire(*args)

    def release(self):
        self.lock.release()

    def __enter__(self):
        self.lock.acquire()
        return self

    def __exit__(self, *args):
        self.lock.release()

    def wait(self, timeout=None):
        turn = threading.Event()
        state = self.lock._release_save()
        self.sleeping.append(turn)
        self.paused.set()
        turn.wait()
        self.lock._acquire_restore(state)
        return True

    def wait_for(self, predicate, timeout=None):
        result = predicate()
        while not result:
            self.wait()
            result = predicate()
        return result

    def notify(self, n=1):
        if not self.lock._is_owned():
            raise RuntimeError("cannot notify on un-acquired lock")
        self.ready.extend(self.sleeping[:n])
        del self.sleeping[:n]

    def notify_all(self):
        self.notify(len(self.sleeping))

    def step(self, go):
        self.paused.clear()
        go()
        if not self.paused.wait(1.5):
            stuck()


def main():
    words = sys.stdin.read().split()
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    cond = StepCondition()
    counter = ThaliCounter(cond)
    served = []
    total = 0
    student = 0
    need = {}

    def run(action, k, who):
        try:
            action(k)
            if who:
                served.append(who)
        finally:
            cond.paused.set()

    for i in range(int(words[0])):
        kind, k = words[1 + 2 * i], int(words[2 + 2 * i])
        served.clear()
        if kind == "A":
            total += k
            thread = threading.Thread(target=run, args=(counter.add, k, 0), daemon=True)
        else:
            student += 1
            need[student] = k
            thread = threading.Thread(target=run, args=(counter.take, k, student), daemon=True)
        cond.step(thread.start)
        turns = 0
        while cond.ready:
            turns += 1
            if turns > 1000:
                stuck()
            cond.step(cond.ready.pop(0).set)
        total -= sum(need[s] for s in served)
        print(" ".join(str(v) for v in [total] + served))
    sys.stdout.flush()
    os._exit(0)


main()
