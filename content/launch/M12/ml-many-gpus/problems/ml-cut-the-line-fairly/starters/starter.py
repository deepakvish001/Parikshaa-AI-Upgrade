import sys
import numpy as np


def sheds_for_orders(time, memory, belt, limit, most, orders):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        L, limit, most, q = [int(x) for x in data[at:at + 4]]
        at += 4
        parts = []
        for size in (L, L, L, q):
            parts.append(data[at:at + size].copy())
            at += size
        sheds, finish = sheds_for_orders(parts[0], parts[1], parts[2], limit, most, parts[3])
        print("\n".join("%d %d" % (int(a), int(b)) for a, b in zip(sheds, finish)))


main()
