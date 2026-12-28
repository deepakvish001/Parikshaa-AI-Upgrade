import sys
import numpy as np


def check_table(K, tol):
    gap = np.abs(K - K.T).max()
    if gap > tol:
        return "uneven", gap
    even = (K + K.T) / 2.0
    low = np.linalg.eigvalsh(even)[0]
    if np.linalg.det(even) < -tol:
        return "negative", low
    return "valid", low


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, tol = int(data[at]), float(data[at + 1])
        at += 2
        K = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        word, value = check_table(K, tol)
        print("%s %.6f" % (word, value))


main()
