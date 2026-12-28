import sys
import numpy as np


def prune_by_price(left, right, cost, asked):
    n = len(cost)
    kids = list(zip(left.tolist(), right.tolist()))
    parent = [-1] * n
    order = [0]
    for v in order:
        for c in kids[v]:
            if c >= 0:
                parent[c] = v
                order.append(c)
    under = cost.copy()
    many = np.ones(n, dtype=np.int64)
    for v in reversed(order):
        l, r = kids[v]
        if l >= 0:
            under[v] = under[l] + under[r]
            many[v] = many[l] + many[r]
    inner = left >= 0
    balance = np.where(inner, (cost - under) / np.maximum(many - 1, 1), np.inf)
    prices, leaves = [0.0], [int(many[0])]
    while many[0] > 1:
        v = int(np.argmin(balance))
        price = float(balance[v])
        more, fewer = cost[v] - under[v], many[v] - 1
        gone = [v]
        for u in gone:
            if balance[u] < np.inf:
                gone += kids[u]
        balance[gone] = np.inf
        up, u = [], v
        while u >= 0:
            up.append(u)
            u = parent[u]
        under[up] += more
        many[up] -= fewer
        up = up[1:]
        balance[up] = (cost[up] - under[up]) / np.maximum(many[up] - 1, 1)
        if price > prices[-1] + 1e-9:
            prices.append(price)
            leaves.append(0)
        leaves[-1] = int(many[0])
    prices, leaves = np.array(prices), np.array(leaves)
    return prices, leaves, leaves[np.searchsorted(prices, asked, side="right") - 1]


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
