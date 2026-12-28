import sys
import numpy as np


def stretches(A):
    m, n = A.shape
    small = A.T @ A if n <= 2000 else A @ A.T
    values = np.linalg.eigvalsh(small)[::-1]
    values = np.where(values < 1e-12 * values[0], 0.0, values)
    return np.sqrt(np.maximum(values, 0.0))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        print(" ".join("%.6f" % v for v in stretches(A)))


main()
