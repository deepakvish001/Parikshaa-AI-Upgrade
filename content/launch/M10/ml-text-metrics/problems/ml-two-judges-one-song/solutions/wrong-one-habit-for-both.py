import sys
import numpy as np


def agreement(first, second, k):
    n = len(first)
    p_o = np.mean(first == second)
    a = np.bincount(first, minlength=k)
    b = np.bincount(second, minlength=k)
    both = int(a @ b)
    p_e = float(np.sum(((a + b) / (2 * n)) ** 2))
    if both == n * n:
        return p_o, 1.0, 1.0
    return p_o, p_e, (p_o - p_e) / (1 - p_e)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        first, second = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        print("%.6f %.6f %.6f" % agreement(first, second, k))


main()
