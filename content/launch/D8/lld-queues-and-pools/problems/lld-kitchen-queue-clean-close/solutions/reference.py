import sys
import os
import threading
from collections import deque


class OrderQueue:
    def __init__(self, limit, cond):
        self._limit = limit
        self._cond = cond
        self._orders = deque()
        self._closed = False

    def put(self, order):
        with self._cond:
            while len(self._orders) >= self._limit and not self._closed:
                self._cond.wait()
            if self._closed:
                return False
            self._orders.append(order)
            self._cond.notify_all()
            return True

    def take(self):
        with self._cond:
            while not self._orders and not self._closed:
                self._cond.wait()
            if not self._orders:
                return None
            order = self._orders.popleft()
            self._cond.notify_all()
            return order

    def close(self):
        with self._cond:
            self._closed = True
            self._cond.notify_all()


# ---- The program around your class. ----
def stuck():
    sys.stdout.write("STUCK\n")
    sys.stdout.flush()
    os._exit(0)


def watchdog():
    threading.Event().wait(2.5)
    stuck()


class TurnCondition:
    """Works like threading.Condition, but woken threads go on one by one, when the program gives them a turn."""

    def __init__(self):
        self.lock = threading.RLock()
        self.asleep = []
        self.ready = []
        self.still = threading.Event()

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
        self.asleep.append(turn)
        self.still.set()
        turn.wait()
        self.lock._acquire_restore(state)
        return True

    def wait_for(self, predicate, timeout=None):
        while not (result := predicate()):
            self.wait()
        return result

    def notify(self, n=1):
        if not self.lock._is_owned():
            raise RuntimeError("cannot notify on un-acquired lock")
        self.ready.extend(self.asleep[:n])
        del self.asleep[:n]

    def notify_all(self):
        self.notify(len(self.asleep))

    def play(self, call):
        """Runs `call` in a thread of its own, then every woken thread, until all have ended or sleep."""

        def body():
            try:
                call()
            finally:
                self.still.set()

        self.step(threading.Thread(target=body, daemon=True).start)
        turns = 0
        while self.ready:
            turns += 1
            if turns > 5000:
                stuck()
            self.step(self.ready.pop(0).set)

    def step(self, go):
        self.still.clear()
        go()
        if not self.still.wait(1.5):
            stuck()


def main():
    q, limit = map(int, input().split())
    threading.stack_size(256 * 1024)
    threading.Thread(target=watchdog, daemon=True).start()
    cond = TurnCondition()
    orders = OrderQueue(limit, cond)
    said = []

    def call(number, kind, order):
        try:
            if kind == "put":
                answer = {True: "in", False: "refused"}[orders.put(order)]
            elif kind == "take":
                answer = orders.take()
                answer = "none" if answer is None else answer
            else:
                orders.close()
                answer = "closed"
        except Exception:
            answer = "error"
        said.append(f"{number}:{answer}")

    for number in range(1, q + 1):
        kind, *rest = input().split()
        said.clear()
        cond.play(lambda: call(number, kind, int(rest[0]) if rest else None))
        print(" ".join(said) or "-")
    sys.stdout.flush()
    os._exit(0)


main()
