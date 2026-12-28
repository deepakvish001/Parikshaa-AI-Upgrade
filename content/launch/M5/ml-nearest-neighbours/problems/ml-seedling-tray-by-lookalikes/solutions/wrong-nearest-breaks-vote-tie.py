import sys
import numpy as np


def tray_for(X, tray, q, k):
    far = ((X - q) ** 2).sum(axis=1)
    nearest = np.argsort(far, kind="stable")[:k]
    votes = np.bincount(tray[nearest], minlength=10)
    winner = max((int(c) for c in tray[nearest]), key=lambda c: votes[c])
    return winner, int(votes[winner])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(x) for x in data[at:at + 3])
        at += 3
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        q = data[at:at + d]
        at += d
        winner, votes = tray_for(table[:, :d].copy(), table[:, d].copy(), q.copy(), k)
        print("%d %d" % (winner, votes))


main()
