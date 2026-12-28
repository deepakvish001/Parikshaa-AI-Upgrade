import sys
import numpy as np


def best_crowd(X, kind, C, K):
    sq = (X * X).sum(axis=1)
    d2 = sq[:, None] + sq[None, :] - 2 * (X @ X.T)
    np.fill_diagonal(d2, d2.max() + 1)
    order = np.argsort(d2, axis=1, kind="stable")[:, :K]
    votes = np.eye(C, dtype=np.int16)[kind[order]]
    np.cumsum(votes, axis=1, out=votes)
    guess = votes.argmax(axis=2)
    errors = (guess != kind[:, None]).sum(axis=0)
    return K - int(np.argmin(errors[::-1])), errors


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, C, K = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        k, errors = best_crowd(rows[:, :d].copy(), rows[:, d].copy(), C, K)
        print("%d %.6f" % (k, errors[k - 1] / n))
        print(*(int(e) for e in errors))


main()
