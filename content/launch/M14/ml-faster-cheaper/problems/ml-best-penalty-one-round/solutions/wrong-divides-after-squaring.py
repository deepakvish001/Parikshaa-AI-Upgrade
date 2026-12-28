import sys
import numpy as np


def outside_errors(X, y, lams):
    U, s, _ = np.linalg.svd(X, full_matrices=False)
    keep = (s ** 2)[:, None] / ((s ** 2)[:, None] + lams[None, :])
    guess = U @ (keep * (U.T @ y)[:, None])
    pull = (U ** 2) @ keep
    gap = (y[:, None] - guess) / (1.0 - pull)
    errors = (gap ** 2 * (1.0 - pull)).mean(axis=0)
    best = int(np.argmax(errors <= errors.min() + 1e-6))
    return lams[best], errors


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, p, m = (int(v) for v in data[at:at + 3])
        at += 3
        table = data[at:at + n * (p + 1)].reshape(n, p + 1)
        at += n * (p + 1)
        lams = data[at:at + m]
        at += m
        best, errors = outside_errors(table[:, :p], table[:, p], lams)
        print("%.6f" % best)
        print(" ".join("%.6f" % e for e in errors))


main()
