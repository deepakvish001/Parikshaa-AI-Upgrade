import sys
import numpy as np


def train(X, y, w0, lr, beta, k, a, mode, b, T):
    n = len(X)
    slow, fast = w0.copy(), w0.copy()
    v, u = np.zeros(len(w0)), np.zeros(len(w0))
    losses = []
    for t in range(T):
        rows = np.arange(t * b, t * b + b) % n
        batch = X[rows]
        v = beta * v + batch.T @ (batch @ fast - y[rows]) / b
        fast = fast - lr * v
        if (t + 1) % k == 0 or t == T - 1:
            slow = slow + a * (fast - slow)
            fast = slow
            if mode == "reset":
                v = np.zeros(len(w0))
            elif mode == "blend":
                v = a * v + (1 - a) * u
                u = v
            losses.append(((X @ slow - y) ** 2).mean() / 2)
    return np.array(losses), slow, fast, v


def cycle_rate(h, lr, beta, k, a, mode):
    step = np.empty((len(h), 2, 2))
    step[:, 0, 0] = 1 - lr * h
    step[:, 0, 1] = -lr * beta
    step[:, 1, 0] = h
    step[:, 1, 1] = beta
    cycle = np.linalg.matrix_power(step, k)
    cycle[:, 0] *= a
    cycle[:, 0, 0] += 1 - a
    if mode == "reset":
        cycle[:, 1] = 0
    elif mode == "blend":
        cycle[:, 1] *= a
        cycle[:, 1, 1] += 1 - a
    return np.abs(np.linalg.eigvals(cycle)).max(axis=1)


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
