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


def bell(r):
    for i in range(1, r + 1):
        yield None
        out.append(f"ring {i}")


def student(line, i):
    name, wait = line[i]
    out.append(f"{name} out")
    for _ in range(wait):
        yield None
    if i == len(line) - 1:
        return 1
    c = yield spawn(student(line, i + 1))
    out.append(f"{name} back {c}")
    return c + 1


def main():
    words = iter(sys.stdin.read().split())
    h, r = int(next(words)), int(next(words))
    spawn(bell(r))
    for _ in range(h):
        house = next(words)
        k = int(next(words))
        line = []
        for _ in range(k):
            name = next(words)
            line.append((name, int(next(words))))
        spawn(student(line, 0)).then(lambda c, house=house: out.append(f"{house} done {c}"))
    out.append("all sent")
    run()
    print("\n".join(out))


main()
