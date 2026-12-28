import sys
import numpy as np


class Schedule:
    def __init__(self, base, warm, every, gamma):
        self.base, self.warm, self.every, self.gamma = base, warm, every, gamma
        self.epoch = 0

    def rate(self):
        if self.epoch < self.warm:
            return self.base * (self.epoch + 1) / self.warm
        return self.base * self.gamma ** ((self.epoch - self.warm) // self.every)

    def step(self):
        self.epoch += 1


def train(X, y, w, size, epochs, sched):
    w = w.copy()
    rates = []
    for _ in range(epochs):
        r = sched.rate()
        for start in range(0, len(y), size):
            x, want = X[start:start + size], y[start:start + size]
            g = 2 / len(want) * x.T @ (x @ w - want)
            w -= r * g
            rates.append(r)
            sched.step()
            r = sched.rate()
    return w, rates


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, size, epochs = map(int, data[at:at + 4])
        sched = Schedule(float(data[at + 4]), int(data[at + 5]), int(data[at + 6]), float(data[at + 7]))
        at += 8
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        w, rates = train(table[:, :d], table[:, d], w, size, epochs, sched)
        print(" ".join("%.8f" % v for v in w))
        print(" ".join("%.8f" % v for v in rates))


main()
