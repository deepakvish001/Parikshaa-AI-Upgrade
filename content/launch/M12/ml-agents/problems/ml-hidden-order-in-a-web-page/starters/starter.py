import sys
import numpy as np


def desk_gate(feeds, web, sealed, uses, risky, seen):
    pass


def main():
    data = sys.stdin.read().split()

    def table(rows, wide):
        return (np.frombuffer("".join(rows).encode(), dtype=np.uint8) - 48).reshape(len(rows), wide).astype(np.int64)

    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        feeds = table(data[at:at + n], n)
        web, sealed = table(data[at + n:at + n + 2], n)
        at += n + 2
        uses = table(data[at:at + q], n)
        risky = table(data[at + q:at + q + 1], q)[0]
        at += q + 1
        seen = np.array(data[at:at + q], dtype=np.int64)
        at += q
        stop, count = desk_gate(feeds, web, sealed, uses, risky, seen)
        for s, r in zip(stop, count):
            print("stop" if s else "run", int(r))


main()
