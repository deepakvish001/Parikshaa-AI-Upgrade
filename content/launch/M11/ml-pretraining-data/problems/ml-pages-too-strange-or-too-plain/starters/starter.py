import sys
import numpy as np


def keep_middle(trusted, pages, V, alpha, low, high):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, alpha, low, high = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        K, M = int(data[at + 4]), int(data[at + 5])
        at += 6
        rows = []
        for _ in range(K + M):
            size = int(data[at])
            rows.append(np.array(data[at + 1:at + 1 + size], dtype=np.int64))
            at += 1 + size
        ppl, kept = keep_middle(rows[:K], rows[K:], V, alpha, low, high)
        print(" ".join("%.9f" % x for x in ppl))
        print(" ".join(map(str, [len(kept)] + [int(x) for x in kept])))


main()
