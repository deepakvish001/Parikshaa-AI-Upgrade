import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, top = data[0], data[1], data[2]
    at = 3
    cost = []
    for _ in range(n):
        cost.append(data[at:at + top + 1])
        at += top + 1
    links = [tuple(data[at + 4 * i:at + 4 * i + 4]) for i in range(m)]
    best = None
    for x in product(range(top + 1), repeat=n):
        total = 0
        for i in range(n):
            total += cost[i][x[i]]
        for i, j, d, w in links:
            total += w * max(0, x[j - 1] - x[i - 1] - d)
        if best is None or total < best:
            best = total
    print(best)


main()
