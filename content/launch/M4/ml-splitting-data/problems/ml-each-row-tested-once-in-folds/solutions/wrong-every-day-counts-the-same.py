import sys
import numpy as np


def fold_errors(sales, k):
    n = len(sales)
    total = sales.sum()
    sizes = np.full(k, n // k)
    sizes[:n % k] += 1
    errors = np.empty(k)
    start = 0
    for j, size in enumerate(sizes):
        block = sales[start:start + size]
        guess = (total - block.sum()) / (n - size)
        errors[j] = np.abs(block - guess).mean()
        start += size
    return errors, (errors * sizes).sum() / n


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        sales = np.array(data[at:at + n], dtype=np.float64)
        at += n
        errors, score = fold_errors(sales, k)
        print(" ".join("%.6f" % e for e in errors))
        print("%.6f" % score)


main()
