import sys
import ctypes
import os
import threading

out = []
idle = threading.Semaphore(0)
here = threading.local()
ready = []


ctypes.CDLL(None).mallopt(-8, 1)  # one malloc arena: many threads in little memory
threading.stack_size(1 << 17)


def stuck():
    print("\n".join(out + ["STUCK"]), flush=True)
    os._exit(0)


def park(queue):
    me = getattr(here, "go", None)
    if me is None:
        stuck()
    queue.append(me)
    idle.release()
    me.acquire()


def spawn(job):
    go = threading.Semaphore(0)

    def body():
        go.acquire()
        here.go = go
        try:
            job()
        finally:
            idle.release()

    threading.Thread(target=body, daemon=True).start()
    ready.append(go)


def settle():
    while ready:
        ready.pop(0).release()
        if not idle.acquire(timeout=2):
            stuck()


def run(main):
    worker = threading.Thread(target=main, daemon=True)
    worker.start()
    worker.join(5)
    if worker.is_alive():
        stuck()


class Lock:
    def __init__(self):
        self.held = False
        self.queue = []

    def acquire(self, blocking=True, timeout=None):
        if not self.held:
            self.held = True
            return True
        if not blocking:
            return False
        park(self.queue)
        return True

    def release(self):
        if self.queue:
            ready.append(self.queue.pop(0))
        else:
            self.held = False


class Condition:
    def __init__(self):
        self.lock = Lock()
        self.queue = []

    def acquire(self):
        return self.lock.acquire()

    def release(self):
        self.lock.release()

    def __enter__(self):
        self.lock.acquire()
        return self

    def __exit__(self, *error):
        self.lock.release()

    def wait(self, timeout=None):
        self.lock.release()
        park(self.queue)
        self.lock.acquire()
        return True

    def wait_for(self, test, timeout=None):
        while not test():
            self.wait()
        return True

    def notify(self, n=1):
        for _ in range(min(n, len(self.queue))):
            ready.append(self.queue.pop(0))

    def notify_all(self):
        self.notify(len(self.queue))


class Round:
    def __init__(self):
        self.done = False
        self.ok = False


class Huddle:
    def __init__(self, size, make_condition, on_full):
        self.size = size
        self.on_full = on_full
        self.cond = make_condition()
        self.round = Round()
        self.count = 0
        self.broken = False

    def finish(self, ok):
        self.round.done = True
        self.round.ok = ok
        self.round = Round()
        self.count = 0
        self.cond.notify_all()

    def arrive(self):
        with self.cond:
            if self.broken:
                return -1
            mine = self.round
            place = self.count
            self.count += 1
            if self.count == self.size:
                self.on_full()
                self.finish(True)
                return place
            while not mine.done:
                self.cond.wait()
            return -1 if self.broken else place

    def abort(self):
        with self.cond:
            self.broken = True
            self.finish(False)

    def reset(self):
        with self.cond:
            self.broken = False
            self.finish(False)


def main():
    data = sys.stdin.read().split()
    h = int(data[0])
    full = [0]

    def on_full():
        full[0] += 1

    huddles = [Huddle(int(v), Condition, on_full) for v in data[2:2 + h]]
    came = [0] * h
    left = [0] * h
    done = []
    n = 0

    def player(i, who):
        place = huddles[i].arrive()
        left[i] += 1
        done.append((who, place))

    p = 2 + h
    while p < len(data):
        op = data[p]
        i = int(data[p + 1]) - 1
        p += 2
        done.clear()
        full[0] = 0
        if op == "a":
            for _ in range(int(data[p])):
                n += 1
                came[i] += 1
                spawn(lambda i=i, who=n: player(i, who))
            p += 1
        elif op == "b":
            huddles[i].abort()
        else:
            huddles[i].reset()
        settle()
        parts = [str(full[0]), str(came[i] - left[i])] + [f"{x}:{k}" for x, k in sorted(done)]
        out.append(" ".join(parts))
    print("\n".join(out), flush=True)


run(main)
