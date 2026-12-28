import sys
import numpy as np


def odd_scores(readings, ridge):
    n, d = readings.shape
    scores = np.zeros(n)
    for i in range(n):
        others = np.delete(readings, i, axis=0)
        cov = np.cov(others, rowvar=False).reshape(d, d) + ridge * np.eye(d)
        gap = readings[i] - others.mean(axis=0)
        scores[i] = gap @ np.linalg.solve(cov, gap)
    return scores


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
