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


class Event:
    def __init__(self):
        self.flag = False
        self.queue = []

    def is_set(self):
        return self.flag

    def set(self):
        self.flag = True
        ready.extend(self.queue)
        self.queue.clear()

    def clear(self):
        self.flag = False

    def wait(self, timeout=None):
        if not self.flag:
            park(self.queue)
        return True


class Gate:
    def __init__(self, make_event):
        self.door = make_event()

    def pass_gate(self):
        while not self.door.is_set():
            self.door.wait()

    def open_gate(self):
        self.door.set()

    def close_gate(self):
        self.door.clear()

    def let_waiting_in(self):
        if not self.door.is_set():
            self.door.set()
            self.door.clear()


def main():
    data = sys.stdin.read().split()
    g = int(data[0])
    gates = [Gate(Event) for _ in range(g)]
    came = [0] * g
    went = [0] * g

    def fan(i):
        gates[i].pass_gate()
        went[i] += 1

    for p in range(2, len(data), 2):
        op = data[p]
        i = int(data[p + 1]) - 1
        before = went[i]
        if op == "a":
            came[i] += 1
            spawn(lambda i=i: fan(i))
        elif op == "o":
            gates[i].open_gate()
        elif op == "c":
            gates[i].close_gate()
        else:
            gates[i].let_waiting_in()
        settle()
        out.append(f"{went[i] - before} {came[i] - went[i]}")
    print("\n".join(out), flush=True)


run(main)
