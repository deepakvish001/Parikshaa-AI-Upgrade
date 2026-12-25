import sys


def primed(make):
    def start(*args):
        stage = make(*args)
        next(stage)
        return stage

    return start


@primed
def cut(fee, nxt):
    while True:
        x = yield
        if x is None:
            nxt.send(None)
        elif x > fee:
            nxt.send(x - fee)


@primed
def atleast(low, nxt):
    while True:
        x = yield
        if x is None or x >= low:
            nxt.send(x)


@primed
def pack(k, nxt):
    held = total = 0
    while True:
        x = yield
        if x is not None:
            held += 1
            total += x
        if held == k:
            nxt.send(total)
            held = total = 0
        if x is None:
            held = total = 0
            nxt.send(None)


@primed
def box(out):
    total = count = 0
    while True:
        x = yield
        if x is None:
            out.append(f"end:{total}:{count}")
            total = count = 0
        else:
            total += x
            count += 1
            out.append(str(total))


def main():
    data = iter(sys.stdin.read().split())
    a, b, q = int(next(data)), int(next(data)), int(next(data))
    heads, outs = [], []
    for size in (a, b):
        plan = [(next(data), int(next(data))) for _ in range(size)]
        out = []
        head = box(out)
        for name, value in reversed(plan):
            make = {"cut": cut, "min": atleast, "pack": pack}[name]
            head = make(value, head)
        heads.append(head)
        outs.append(out)
    for _ in range(q):
        c = int(next(data)) - 1
        word = next(data)
        heads[c].send(None if word == "end" else int(word))
        print(" ".join(outs[c]) or "-")
        outs[c].clear()


main()
