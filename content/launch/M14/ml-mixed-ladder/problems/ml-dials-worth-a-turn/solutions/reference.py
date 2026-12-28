import sys
import numpy as np


def dial_slopes(X, y, X2, y2, k):
    n, d = X.shape
    A = np.column_stack([X, np.ones(n)])
    B = np.column_stack([X2, np.ones(len(X2))])
    charge = np.append(np.exp(k), 0.0)
    H = A.T @ A / n + np.diag(charge)
    w = np.linalg.solve(H, A.T @ y / n)
    miss = B @ w - y2
    pull = 2.0 * (B.T @ miss) / len(y2)
    u = np.linalg.solve(H, pull)
    return miss @ miss / len(y2), -(charge * w * u)[:d]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = (int(x) for x in data[at:at + 3])
        at += 3
        k = np.array(data[at:at + d], dtype=np.float64)
        at += d
        size = (n + m) * (d + 1)
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(n + m, d + 1)
        at += size
        s, slopes = dial_slopes(rows[:n, :d], rows[:n, d], rows[n:, :d], rows[n:, d], k)
        print("%.6f " % s + " ".join("%.6f" % v for v in slopes))


main()
