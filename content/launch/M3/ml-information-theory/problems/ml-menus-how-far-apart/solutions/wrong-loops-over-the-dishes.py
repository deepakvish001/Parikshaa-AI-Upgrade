import math
import sys
import numpy as np


def menu_distances(orders):
    P = (orders / orders.sum(axis=1, keepdims=True)).tolist()
    n = len(P)
    out = np.zeros((n, n))
    for a in range(n):
        for b in range(a):
            total = 0.0
            for x, y in zip(P[a], P[b]):
                m = (x + y) / 2
                if x > 0:
                    total += x * math.log2(x / m)
                if y > 0:
                    total += y * math.log2(y / m)
            out[a, b] = out[b, a] = math.sqrt(max(0.0, total / 2))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        orders = np.array(data[at:at + n * k], dtype=np.int64).reshape(n, k)
        at += n * k
        out = np.asarray(menu_distances(orders), dtype=np.float64)
        for row in out.reshape(n, n).tolist():
            print(" ".join("%.7f" % x for x in row))


main()
