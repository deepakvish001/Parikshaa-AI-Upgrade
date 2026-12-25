import sys


# Write cut(fee, nxt), atleast(low, nxt), pack(k, nxt) and box(out).
# Each returns a coroutine that is already waiting for its first send.
def cut(fee, nxt):
    yield
~ def atleast(low, nxt):
    yield
~ def pack(k, nxt):
    yield
~ def box(out):
    yield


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
