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


def minute(i, m):
    if i > m:
        return

    def tick():
        out.append(f"minute {i}")
        minute(i + 1, m)

    macro.append(tick)


def bus(name, route):
    for i, letter in enumerate(route, 1):
        if letter == "T":
            light = Future()
            macro.append(lambda f=light: f.resolve(None))
            yield light
        else:
            yield None
        out.append(f"{name} stop {i}")
    return f"{name} done"


def main():
    data = sys.stdin.read().split()
    b, m = int(data[0]), int(data[1])
    minute(1, m)
    for i in range(b):
        spawn(bus(data[2 + 2 * i], data[3 + 2 * i])).then(out.append)
    out.append("flag down")
    run()
    print("\n".join(out))


main()
