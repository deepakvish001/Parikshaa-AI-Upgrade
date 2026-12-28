import sys
import numpy as np


def pile_distance(A, B):
    mean_a, mean_b = A.mean(axis=0), B.mean(axis=0)
    a = (A - mean_a) / np.sqrt(len(A) - 1)
    b = (B - mean_b) / np.sqrt(len(B) - 1)
    # Small tables with Ra.T @ Ra = C1 and Rb.T @ Rb = C2.
    Ra = np.linalg.qr(a, mode="r")
    Rb = np.linalg.qr(b, mode="r")
    # The singular values are the roots of the eigenvalues of C1 C2.
    root = np.linalg.svd(Ra @ Rb.T, compute_uv=False).sum()
    centre = ((mean_a - mean_b) ** 2).sum()
    spread = (a ** 2).sum() + (b ** 2).sum() - 2 * root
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
