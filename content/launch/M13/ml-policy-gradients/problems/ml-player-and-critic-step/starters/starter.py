import sys
import numpy as np


def play_and_learn(X, nxt, rew, theta, w, start, u, alpha, beta, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, d, m, start = (int(v) for v in data[at:at + 5])
        alpha, beta, gamma = (float(v) for v in data[at + 5:at + 8])
        at += 8
        parts = []
        for rows, cols in ((S, d), (S, A), (S, A), (d, A), (1, d), (1, m)):
            parts.append(np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols))
            at += rows * cols
        X, nxt, rew, theta, w, u = parts
        theta, w, ended = play_and_learn(X, nxt.astype(np.int64), rew, theta, w[0], start, u[0], alpha, beta, gamma)
        print(ended)
        print(" ".join("%.6f" % v for v in np.asarray(theta).ravel()))
        print(" ".join("%.6f" % v for v in np.asarray(w).ravel()))


main()
