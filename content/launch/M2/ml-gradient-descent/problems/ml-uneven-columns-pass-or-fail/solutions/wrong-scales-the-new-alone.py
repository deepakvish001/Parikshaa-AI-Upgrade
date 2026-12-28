import sys
import numpy as np


def predict_unseen(X, y, Z):
    mid, dev = X.mean(axis=0), X.std(axis=0)
    dev = np.where(np.ptp(X, axis=0) == 0, 1.0, dev)
    own = np.where(np.ptp(Z, axis=0) == 0, 1.0, Z.std(axis=0))
    A, B = (X - mid) / dev, (Z - Z.mean(axis=0)) / own
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(800):
        miss = 1 / (1 + np.exp(-np.clip(A @ w + b, -500, 500))) - y
        w -= miss @ A / len(y)
        b -= miss.mean()
    return (B @ w + b > 0).astype(int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(x) for x in data[at:at + 3])
        at += 3
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        Z = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        answer = predict_unseen(rows[:, :-1], rows[:, -1].astype(np.int64), Z)
        print(" ".join(str(int(v)) for v in answer))


main()
