import sys
from collections import deque

micro = deque()
macro = deque()
out = []


class Future:
    def __init__(self):
        self.done = False
        self.value = None
        self.waiting = []

    def resolve(self, value):
        self.done = True
        self.value = value
        for f in self.waiting:
            micro.append((f, value))

    def then(self, f):
        if self.done:
            micro.append((f, self.value))
        else:
            self.waiting.append(f)


def spawn(gen):
    result = Future()

    def step(value=None):
        try:
            waited = gen.send(value)
        except StopIteration as stop:
            result.resolve(stop.value)
            return
        if waited is None:
            micro.append((step, None))
        else:
            waited.then(step)

    step()
    return result


def run():
    while micro or macro:
        while micro:
            f, value = micro.popleft()
            f(value)
        if macro:
            macro.popleft()()


def driver(t):
    for i in range(1, t + 1):
        yield None
        out.append(f"horn {i}")


def child(name, bags):
    out.append(f"{name} steps in")
    for i in range(1, bags + 1):
        yield None
        out.append(f"{name} bag {i}")
    return f"{name} seated"


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    spawn(driver(t))
    for i in range(n):
        spawn(child(data[2 + 2 * i], int(data[3 + 2 * i]))).then(out.append)
    out.append("doors shut")
    run()
    print("\n".join(out))


main()
