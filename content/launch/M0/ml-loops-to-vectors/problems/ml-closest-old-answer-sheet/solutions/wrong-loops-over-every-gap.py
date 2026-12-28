import sys
import numpy as np


def closest_sheet(new, old):
    rows = old.tolist()
    where, far = [], []
    for a in new.tolist():
        best, at = None, -1
        for j, b in enumerate(rows):
            total = 0.0
            for q in range(len(a)):
                gap = a[q] - b[q]
                total += gap * gap
            if best is None or total < best:
                best, at = total, j
        where.append(at)
        far.append(best ** 0.5)
    return where, far


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        new = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        old = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        where, far = closest_sheet(new, old)
        for i in range(n):
            print("%d %.6f" % (where[i], far[i]))


main()
