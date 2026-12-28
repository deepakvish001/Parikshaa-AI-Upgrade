import sys
import numpy as np


def learn_by_heart(x, y, rate, bar, most):
    n, d = x.shape
    w, b = np.zeros(d), 0.0
    for step in range(most + 1):
        miss = x @ w + b - y
        loss = float(np.mean(miss ** 2))
        if loss <= bar:
            return "learned", step, loss
        if loss > 1000000:
            return "blown", step, loss
        if step == most:
            return "stuck", step, loss
        w = w - rate * 2 / n * (x.T @ miss)
        b = b - rate * 2 / n * (x @ w + b - y).sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        rate, bar, most = float(data[at + 2]), float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        word, steps, loss = learn_by_heart(rows[:, :d].copy(), rows[:, d].copy(), rate, bar, most)
        print("%s %d %.6f" % (word, steps, loss))


main()
