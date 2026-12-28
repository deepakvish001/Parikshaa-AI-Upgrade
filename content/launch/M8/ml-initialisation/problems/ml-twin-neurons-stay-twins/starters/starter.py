import sys
import numpy as np


def train_twins(X, y, W, a, rate, steps):
    return 0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D, H = int(data[at]), int(data[at + 1]), int(data[at + 2])
        rate, steps = float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = np.array(data[at:at + (N + H) * (D + 1)], dtype=np.float64).reshape(N + H, D + 1)
        at += (N + H) * (D + 1)
        X, y = rows[:N, :D], rows[:N, D]
        a, W = rows[N:, 0], rows[N:, 1:]
        print("%d %.6f %.6f" % train_twins(X, y, W, a, rate, steps))


main()
