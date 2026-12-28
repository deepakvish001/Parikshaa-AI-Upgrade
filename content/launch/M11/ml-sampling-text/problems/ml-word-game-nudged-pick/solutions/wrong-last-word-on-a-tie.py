import sys
import numpy as np


def nudged_pick(scores, ids, values, banned):
    now = scores.copy()
    np.add.at(now, ids, values)
    now[banned] = -np.inf
    best = len(now) - 1 - int(np.argmax(now[::-1]))
    if now[best] == -np.inf:
        return -1, 0.0
    return best, now[best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        c = int(data[at])
        at += 1
        ids = np.array(data[at:at + 2 * c:2], dtype=np.int64)
        values = np.array(data[at + 1:at + 2 * c:2], dtype=np.float64)
        at += 2 * c
        b = int(data[at])
        at += 1
        banned = np.array(data[at:at + b], dtype=np.int64)
        at += b
        word, score = nudged_pick(scores, ids, values, banned)
        print("%d %.6f" % (word, score))


main()
