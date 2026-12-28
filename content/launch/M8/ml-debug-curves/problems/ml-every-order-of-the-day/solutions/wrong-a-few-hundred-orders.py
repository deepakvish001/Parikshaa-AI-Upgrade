import sys
import numpy as np


def step_maps(X, Y, lr):
    M = np.zeros((len(X), 3, 3))
    for i, (x, y) in enumerate(zip(X, Y)):
        M[i] = np.eye(3) - 2 * lr * np.outer([x, 1, 0], [x, 1, -y])
    return M


def order_stats(X, Y, s0, c0, lr, q):
    n = len(X)
    M = step_maps(X, Y, lr)
    sets = np.arange(1 << n)
    used = sum((sets >> i) & 1 for i in range(n))
    mean = np.zeros((1 << n, 3))
    square = np.zeros((1 << n, 3, 3))
    mean[0] = s0, c0, 1
    square[0] = np.outer(mean[0], mean[0])
    for size in range(1, n + 1):
        for i in range(n):
            now = sets[(used == size) & ((sets >> i) & 1 == 1)]
            before = now ^ (1 << i)
            mean[now] += mean[before] @ M[i].T / size
            square[now] += M[i] @ square[before] @ M[i].T / size
    rng = np.random.default_rng(0)
    ends = []
    for _ in range(300):
        u = np.array([s0, c0, 1.0])
        for i in rng.permutation(n):
            u = M[i] @ u
        ends.append(u)
    ends = np.array(ends)
    mean[-1], square[-1] = ends.mean(axis=0), ends.T @ ends / 300
    s, c, _ = mean[-1]
    look = np.array([q, 1, 0])
    return s, c, look @ (square[-1] - np.outer(mean[-1], mean[-1])) @ look


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        s0, c0, lr, q = (float(z) for z in data[at + 1:at + 5])
        at += 5
        X = np.array(data[at:at + n], dtype=np.float64)
        Y = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        at += 2 * n
        print("%.8f %.8f %.8f" % order_stats(X, Y, s0, c0, lr, q))


main()
