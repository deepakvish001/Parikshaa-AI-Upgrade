import sys
import numpy as np


def replay_rounds(errors, alpha, beta, eps, u, fresh):
    rounds, k = u.shape
    n = len(errors)
    p = (np.abs(errors) + eps) ** alpha
    picks = np.zeros((rounds, k), dtype=np.int64)
    weights = np.zeros((rounds, k))
    for r in range(rounds):
        sums = np.cumsum(p)
        marks = (np.arange(k) + u[r]) * (sums[-1] / k)
        chosen = np.minimum(np.searchsorted(sums, marks, side="right"), n - 1)
        picks[r] = chosen
        weights[r] = (p[chosen].min() / p[chosen]) ** beta
        new = (np.abs(fresh[r]) + eps) ** alpha
        for j in range(k - 1, -1, -1):
            p[chosen[j]] = new[j]
    return picks, weights


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, R = int(data[at]), int(data[at + 1]), int(data[at + 2])
        alpha, beta, eps = (float(x) for x in data[at + 3:at + 6])
        at += 6
        errors = np.array(data[at:at + n], dtype=np.float64)
        at += n
        u = np.array(data[at:at + R * k], dtype=np.float64).reshape(R, k)
        at += R * k
        fresh = np.array(data[at:at + R * k], dtype=np.float64).reshape(R, k)
        at += R * k
        picks, weights = replay_rounds(errors, alpha, beta, eps, u, fresh)
        for r in range(R):
            print(" ".join(str(int(i)) for i in picks[r]))
            print(" ".join("%.6f" % x for x in weights[r]))


main()
