import sys
import numpy as np


def train(X, y, w0, lr, beta, k, a, mode, b, T):
    return np.zeros(T // k), w0, w0, w0


def cycle_rate(h, lr, beta, k, a, mode):
    return np.zeros(len(h))


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(size):
        nonlocal at
        at += size
        return np.array(data[at - size:at], dtype=np.float64)

    for _ in range(int(data[0])):
        n, m, b, T, k, c = map(int, data[at:at + 6])
        mode = data[at + 6]
        at += 7
        lr, beta, a = map(float, take(3))
        rows = take(n * (m + 1)).reshape(n, m + 1)
        w0, h = take(m), take(c)
        out = train(rows[:, :m].copy(), rows[:, m].copy(), w0, lr, beta, k, a, mode, b, T)
        for row in (*out, cycle_rate(h, lr, beta, k, a, mode)):
            print(" ".join("%.8f" % z for z in row))


main()
