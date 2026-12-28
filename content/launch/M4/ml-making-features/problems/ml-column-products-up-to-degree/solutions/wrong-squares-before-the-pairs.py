import sys
import numpy as np
from itertools import combinations, combinations_with_replacement
from math import comb


def column_products(X, degree, once):
    pick = combinations if once else combinations_with_replacement
    made = {(): np.ones(len(X))}
    columns = []
    for size in range(1, degree + 1):
        now = {}
        for one in sorted(pick(range(X.shape[1]), size), key=lambda c: len(set(c)) > 1):
            now[one] = made[one[:-1]] * X[:, one[-1]]
            columns.append(now[one])
        made = now
    return np.stack(columns, axis=1)


def how_many(d, degree, once):
    if once:
        return sum(comb(d, size) for size in range(1, degree + 1))
    return comb(d + degree, degree) - 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, degree, once = [int(x) for x in data[at:at + 4]]
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        table = column_products(X, degree, once)
        print(table.shape[1])
        print(" ".join("%.6f" % v for v in table.mean(axis=0)))
        print(" ".join("%.6f" % v for v in table[-1]))
    q = int(data[at])
    at += 1
    for _ in range(q):
        d, degree, once = [int(x) for x in data[at:at + 3]]
        at += 3
        print(how_many(d, degree, once))


main()
