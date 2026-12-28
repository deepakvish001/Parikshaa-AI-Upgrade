import sys
import numpy as np


def climb(X, y, cap_leak, cap_sound, K):
    n, d = X.shape
    signed = X * y[:, None]
    caps = np.where(y > 0, cap_leak, cap_sound)
    top = caps.tolist()
    size = (X * X).sum(axis=1).tolist()
    a = [0.0] * n
    w = np.zeros(d)
    report = np.zeros((K, 3))
    best = np.inf
    for sweep in range(K):
        order = range(n) if sweep % 2 == 0 else range(n - 1, -1, -1)
        start = w.copy()
        for i in order:
            row = signed[i]
            if size[i] == 0:
                a[i] = top[i]
                continue
            new = min(top[i], max(0.0, a[i] + (1 - float(row @ start)) / size[i]))
            if new != a[i]:
                w += (new - a[i]) * row
                a[i] = new
        half = w @ w / 2
        primal = half + caps @ np.maximum(0.0, 1 - signed @ w)
        dual = sum(a) - half
        best = min(best, primal)
        report[sweep] = primal, dual, best - dual
    return report, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K = (int(v) for v in data[at:at + 3])
        cap_leak, cap_sound = float(data[at + 3]), float(data[at + 4])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        report, w = climb(table[:, :d].copy(), table[:, d].copy(), cap_leak, cap_sound, K)
        for row in report:
            print(" ".join("%.9f" % (v + 0.0) for v in row))
        print(" ".join("%.9f" % (v + 0.0) for v in w))


main()
