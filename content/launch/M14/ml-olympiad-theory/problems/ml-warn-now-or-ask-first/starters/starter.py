import sys
import itertools

import numpy as np


def plan_costs(prior, cost, price, table):
    return 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        S, A, m = (int(q) for q in data[at:at + 3])
        at += 3
        prior = data[at:at + S] / 100
        at += S
        cost = data[at:at + A * S].reshape(A, S).copy()
        at += A * S
        price, table = np.zeros(m), []
        for q in range(m):
            price[q], O = data[at], int(data[at + 1])
            at += 2
            table.append(data[at:at + S * O].reshape(S, O) / 100)
            at += S * O
        now, listed, stepwise = plan_costs(prior, cost, price, table)
        print("%.6f %.6f %.6f" % (now, listed, stepwise))


main()
