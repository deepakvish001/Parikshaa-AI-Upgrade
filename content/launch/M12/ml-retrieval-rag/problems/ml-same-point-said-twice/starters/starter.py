import sys
import numpy as np


def pick_notes(query, notes, k, lam):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        query = np.array(data[at:at + d], dtype=np.float64)
        at += d
        notes = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        ids, values = pick_notes(query, notes, k, lam)
        print(*ids)
        print(" ".join("%.6f" % v for v in values))


main()
