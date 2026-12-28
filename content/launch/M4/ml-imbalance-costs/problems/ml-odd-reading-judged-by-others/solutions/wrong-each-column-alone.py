import sys
import numpy as np


def odd_scores(readings, ridge):
    n, d = readings.shape
    z = readings - readings.mean(axis=0)
    full = np.diag((z * z).sum(axis=0)) + (n - 2) * ridge * np.eye(d)
    h = (z * np.linalg.solve(full, z.T).T).sum(axis=1)
    c = n / (n - 1)
    left = 1 - c * h
    return c * c * (n - 2) * h / left


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, ridge = (int(v) for v in data[at:at + 3])
        at += 3
        readings = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        scores = odd_scores(readings, ridge)
        print("\n".join("%.6f" % (s + 0.0) for s in scores))


main()
