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


class Semaphore:
    def __init__(self, n=1):
        self.n = n
        self.queue = []

    def acquire(self, blocking=True, timeout=None):
        if self.n > 0:
            self.n -= 1
            return True
        if not blocking:
            return False
        park(self.queue)
        return True

    def release(self, n=1):
        for _ in range(n):
            if self.queue:
                ready.append(self.queue.pop(0))
            else:
                self.n += 1

    def __enter__(self):
        self.acquire()
        return self

    def __exit__(self, *error):
        self.release()


class Yard:
    def __init__(self, k, make_semaphore):
        self.free = make_semaphore(k)
        self.turn = make_semaphore(1)

    def enter(self, w):
        with self.turn:
            for _ in range(w):
                self.free.acquire()

    def try_enter(self, w):
        if not self.turn.acquire(blocking=False):
            return False
        got = 0
        while got < w and self.free.acquire(blocking=False):
            got += 1
        ok = got == w
        if not ok:
            self.free.release(got)
            return False
        self.turn.release()
        return ok

    def leave(self, w):
        self.free.release(w)


def main():
    data = sys.stdin.read().split()
    yard = Yard(int(data[0]), Semaphore)
    width = {}
    inside = set()
    got = []
    n = 0
    waiting = [0]

    def train(i, w):
        yard.enter(w)
        inside.add(i)
        got.append(i)
        waiting[0] -= 1

    for p in range(2, len(data), 2):
        op = data[p]
        x = int(data[p + 1])
        got.clear()
        if op == "a":
            n += 1
            width[n] = x
            waiting[0] += 1
            spawn(lambda i=n, w=x: train(i, w))
        elif op == "t":
            n += 1
            width[n] = x
            if yard.try_enter(x):
                inside.add(n)
                got.append(n)
        elif x in inside:
            inside.remove(x)
            yard.leave(width[x])
        settle()
        out.append(f"{' '.join(map(str, got)) or '-'} | {waiting[0]}")
    print("\n".join(out), flush=True)


run(main)
