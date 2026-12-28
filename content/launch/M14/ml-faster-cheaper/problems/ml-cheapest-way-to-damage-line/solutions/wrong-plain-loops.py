import sys
import numpy as np


def cheapest_search(cost):
    cost = cost.tolist()
    n = len(cost)
    F = [[0] * (n + 2) for _ in range(n + 2)]
    for a in range(n - 1, -1, -1):
        row = F[a]
        for b in range(a + 1, n + 1):
            best = 10 ** 18
            for i in range(a, b):
                x, y = row[i], F[i + 1][b]
                v = cost[i] + (x if x > y else y)
                if v < best:
                    best = v
            row[b] = best
    bills = [cost[i] + max(F[0][i], F[i + 1][n]) for i in range(n)]
    return min(bills), bills.index(min(bills))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        bill, first = cheapest_search(data[at + 1:at + 1 + n])
        at += 1 + n
        print("%d %d" % (bill, first))


main()
