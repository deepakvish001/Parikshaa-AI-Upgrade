import sys
import numpy as np


def best_wheel(roll, wing, top):
    rolls, wings = roll.tolist(), wing.tolist()
    n, kinds = len(rolls), max(wings) + 1

    def share(m):
        count = [[0] * kinds for _ in range(m)]
        for r, w in zip(rolls, wings):
            count[r % m][w] += 1
        good = 0
        for r, w in zip(rolls, wings):
            row = count[r % m]
            row[w] -= 1
            most = max(row)
            if most > 0 and row.index(most) == w:
                good += 1
            row[w] += 1
        return good / n

    best, at = -1.0, 2
    for m in range(2, top + 1):
        now = share(m)
        if now > best:
            best, at = now, m
    return at, best, share(1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, top = int(data[at]), int(data[at + 1])
        at += 2
        roll = np.array(data[at:at + n], dtype=np.int64)
        at += n
        wing = np.array(data[at:at + n], dtype=np.int64)
        at += n
        m, share, plain = best_wheel(roll, wing, top)
        print("%d %.6f %.6f" % (m, share, plain))


main()
