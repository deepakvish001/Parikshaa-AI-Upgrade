import sys
import numpy as np


def pile_distance(A, B):
    mean_a, mean_b = A.mean(axis=0), B.mean(axis=0)
    a, b = A - mean_a, B - mean_b
    Ca = a.T @ a / (len(A) - 1)
    Cb = b.T @ b / (len(B) - 1)
    values, V = np.linalg.eigh(Ca)
    Q = (V * np.sqrt(np.maximum(values, 0))) @ V.T
    M = Q @ Cb @ Q
    inner = np.linalg.eigvalsh((M + M.T) / 2)
    root = np.sqrt(np.diag(Ca) * np.diag(Cb)).sum()
    centre = ((mean_a - mean_b) ** 2).sum()
    spread = np.trace(Ca) + np.trace(Cb) - 2 * root
    return centre, spread, centre + spread


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = (int(v) for v in data[at:at + 3])
        at += 3
        A = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        B = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        print("%.6f %.6f %.6f" % tuple(pile_distance(A, B)))


main()
