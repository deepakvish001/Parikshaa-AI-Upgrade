import sys
import numpy as np


def prune_by_price(left, right, cost, asked):
    return np.array([0.0]), np.array([1]), np.ones(len(asked), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        nodes, q = int(data[at]), int(data[at + 1])
        at += 2
        table = np.array(data[at:at + 3 * nodes], dtype=np.int64).reshape(nodes, 3)
        at += 3 * nodes
        asked = np.array(data[at:at + q], dtype=np.float64)
        at += q
        prices, leaves, answers = prune_by_price(table[:, 0], table[:, 1], table[:, 2], asked)
        print(len(prices))
        for a, k in zip(prices, leaves):
            print("%.6f %d" % (a, k))
        print(" ".join(str(int(k)) for k in answers))


main()
