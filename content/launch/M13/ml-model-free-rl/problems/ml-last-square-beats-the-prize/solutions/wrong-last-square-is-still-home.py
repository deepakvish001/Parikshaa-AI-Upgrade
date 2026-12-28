import sys
import numpy as np


def scores_from_log(log, S, A, passes, alpha, gamma):
    Q = np.zeros((S, A))
    rows = log.tolist()
    for _ in range(passes):
        for s, a, r, z, flag in rows:
            best = 0.0 if flag == 1 or z == S - 1 else Q[z].max()
            Q[s, a] += alpha * (r + gamma * best - Q[s, a])
    return Q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, n, passes = (int(x) for x in data[at:at + 4])
        alpha, gamma = float(data[at + 4]), float(data[at + 5])
        at += 6
        log = np.array(data[at:at + 5 * n], dtype=np.int64).reshape(n, 5)
        at += 5 * n
        Q = scores_from_log(log, S, A, passes, alpha, gamma)
        for row in Q:
            print(" ".join("%.6f" % x for x in row))


main()
