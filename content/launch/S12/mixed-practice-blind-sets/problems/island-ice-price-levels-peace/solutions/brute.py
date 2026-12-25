import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n, K, m = int(data[0]), int(data[1]), int(data[2])
    cost = [[int(x) for x in data[3 + i * K:3 + (i + 1) * K]] for i in range(n)]
    at = 3 + n * K
    rules = [tuple(int(x) for x in data[at + 4 * r:at + 4 * r + 4]) for r in range(m)]
    best = -1
    for level in product(range(K), repeat=n):
        total = sum(cost[i][level[i]] for i in range(n))
        kept = True
        for t, u, v, w in rules:
            gap = level[u - 1] - level[v - 1]
            if t == 1:
                total += w * max(0, gap)
            elif gap > w:
                kept = False
                break
        if kept and (best < 0 or total < best):
            best = total
    print(best)


main()
