import sys
import numpy as np


def order_costs(A, c, items, counts):
    # the program the workshop sent back
    costs = np.zeros(len(items))
    for r in range(len(items)):
        b = np.zeros(len(A))
        for i, q in zip(items[r], counts[r]):
            b[i] += q
        inverse = np.round(np.linalg.inv(A), 4)
        costs[r] = c @ (inverse @ b)
    return costs


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, m = (int(v) for v in data[at:at + 3])
        at += 3
        A = data[at:at + n * n].reshape(n, n).astype(np.float64)
        at += n * n
        c = data[at:at + n].astype(np.float64)
        at += n
        orders = data[at:at + 2 * k * m].reshape(k, m, 2)
        at += 2 * k * m
        given = (A, c, orders[:, :, 0].copy(), orders[:, :, 1].copy())
        kept = [v.copy() for v in given]
        costs = order_costs(*given)
        if not all(np.array_equal(u, v) for u, v in zip(given, kept)):
            print("the inputs were changed")
        print("\n".join("%.6f" % v for v in costs))


main()
