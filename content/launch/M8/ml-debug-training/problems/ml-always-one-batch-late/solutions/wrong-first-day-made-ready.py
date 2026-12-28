import sys
import numpy as np


def mean_loss(z, y):
    return np.mean(np.logaddexp(0, z) - y * z)


def gradient(X, z, y):
    p = np.exp(-np.logaddexp(0, -z))
    return X.T @ (p - y) / len(y)


def learn_by_day(days, w, lr):
    w = w.copy()
    grad = gradient(days[0][0], days[0][0] @ w, days[0][1])
    losses = []
    for X, y in days:
        z = X @ w
        losses.append(mean_loss(z, y))
        w = w - lr * grad
        grad = gradient(X, z, y)
    return w, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, d, lr = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        days = []
        for _ in range(k):
            m = int(data[at])
            at += 1
            rows = np.array(data[at:at + m * (d + 1)], dtype=np.float64).reshape(m, d + 1)
            at += m * (d + 1)
            days.append((rows[:, :d], rows[:, d]))
        w, losses = learn_by_day(days, w, lr)
        print(" ".join("%.6f" % v for v in w))
        print(" ".join("%.6f" % v for v in losses))


main()
