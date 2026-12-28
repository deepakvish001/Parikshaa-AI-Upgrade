import sys
import numpy as np


def best_wheel(roll, wing, top):
    kinds = int(wing.max()) + 1

    def right(m):
        cell = (roll % m) * kinds + wing
        count = np.bincount(cell, minlength=m * kinds).reshape(m, kinds)
        good = 0
        for w in range(kinds):
            others = count.copy()
            others[:, w] -= 1
            wins = (others.argmax(axis=1) == w) & (others[:, w] > 0)
            good += int(count[wins, w].sum())
        return good

    good = np.array([right(m) for m in range(2, top + 1)])
    at = len(good) - 1 - int(np.argmax(good[::-1]))
    return at + 2, good[at] / len(roll), right(1) / len(roll)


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
