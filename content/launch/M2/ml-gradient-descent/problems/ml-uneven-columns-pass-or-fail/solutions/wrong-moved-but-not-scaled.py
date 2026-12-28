import sys
import numpy as np


def predict_unseen(X, y, Z):
    mid = X.mean(axis=0)
    A, B = X - mid, Z - mid
    rate = 4 / ((A * A).sum(axis=1).mean() + 1)
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(800):
        miss = 1 / (1 + np.exp(-np.clip(A @ w + b, -500, 500))) - y
        w -= rate * (miss @ A) / len(y)
        b -= rate * miss.mean()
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
