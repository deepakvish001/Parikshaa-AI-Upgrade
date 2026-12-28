import sys
import numpy as np


def next_fortnight(sales):
    return np.full(14, sales.mean())
    n = len(sales)
    day = np.arange(n + 14)
    a, b = np.triu_indices(n, 7)
    same = (b - a) % 7 == 0
    a, b = a[same], b[same]
    slope = np.median((sales[b] - sales[a]) / (b - a))
    flat = sales - slope * day[:n]
    level = np.array([np.median(flat[w::7]) for w in range(7)])
    rough = slope * day + level[day % 7]
    miss = np.abs(sales - rough[:n])
    calm = miss <= 6 * np.median(miss) + 1e-9
    table = np.column_stack([(day - n / 2) / n, np.eye(7)[day % 7]])
    if np.linalg.matrix_rank(table[:n][calm]) < 8:
        return rough[n:]
    w = np.linalg.lstsq(table[:n][calm], sales[calm], rcond=None)[0]
    return table[n:] @ w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at + 2])
        at += 3
        sales = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.3f" % v for v in next_fortnight(sales)))


main()
