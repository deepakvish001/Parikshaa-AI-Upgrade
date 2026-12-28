import sys
import numpy as np


def learn_and_tell(X, y, Xv, yv, Xnew):
    mid, wide = X.mean(axis=0), X.std(axis=0)
    wide = np.where(wide > 0, wide, 1.0)
    known, asked = (np.vstack([X, Xv]) - mid) / wide, (Xnew - mid) / wide
    labels = np.concatenate([y, yv])
    out = []
    for pot in asked:
        near = np.argsort(((known - pot) ** 2).sum(axis=1), kind="stable")[:1 if len(y) < 200 else 15]
        out.append(int(labels[near].mean() > 0.5))
    return np.array(out)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, v, m = [int(x) for x in data[at + 1:at + 4]]
        at += 4
        pots = np.array(data[at:at + 11 * (n + v)], dtype=np.float64).reshape(n + v, 11)
        at += 11 * (n + v)
        new = np.array(data[at:at + 10 * m], dtype=np.float64).reshape(m, 10)
        at += 10 * m
        out = learn_and_tell(pots[:n, :10], pots[:n, 10], pots[n:, :10], pots[n:, 10], new)
        print(" ".join(str(int(x)) for x in out))


main()
