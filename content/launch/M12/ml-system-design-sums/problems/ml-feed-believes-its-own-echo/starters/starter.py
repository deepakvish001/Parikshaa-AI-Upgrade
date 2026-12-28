import sys
import numpy as np


def next_feed(up, down, m, card, place, click, cap):
    P = len(up) + 1
    return np.ones(P), np.arange(P), np.arange(P), 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, n, cap = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        parts = []
        for size in (p - 1, p - 1, n, n, n):
            parts.append(np.array(data[at:at + size], dtype=np.int64))
            at += size
        up, down, card, place, click = parts
        looks, a, b, wa, wb = next_feed(up, down, m, card, place, click, cap)
        print(" ".join("%.6f" % x for x in looks))
        print(*a)
        print(*b)
        print("%.6f %.6f" % (wa, wb))


main()
