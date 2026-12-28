import sys
import numpy as np


def train_twins(X, y, W, a, rate, steps):
    N, H = len(X), len(a)
    _, pick, many = np.unique(W, axis=0, return_index=True, return_counts=True)
    start = np.column_stack((a, W))[pick]
    a, W = start[:, 0].copy(), start[:, 1:].copy()
    share = many / H
    h = np.tanh(X @ W.T)
    e = h @ (a * share) - y
    first = np.mean(e * e)
    pace = rate * 2.0 / (N * H)
    for _ in range(steps):
        step_a = h.T @ e
        step_w = ((e[:, None] * (1.0 - h * h)) * a).T @ X
        a -= pace * step_a
        W -= pace * step_w
        h = np.tanh(X @ W.T)
        e = h @ (a * share) - y
    return len(start), first, np.mean(e * e)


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
