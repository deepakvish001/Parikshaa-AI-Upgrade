import sys
import itertools


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n = d[0]
    parent = [0, 0] + d[1:n]
    w = [0] + d[n:2 * n]
    s = [0] + d[2 * n:3 * n]
    g = [0] + d[3 * n:4 * n]
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)
    best = None
    for choice in itertools.product(*[[0] + kids[v] for v in range(1, n + 1)]):
        down = [0] + list(choice)
        total = 0
        for top in range(1, n + 1):
            if top > 1 and down[parent[top]] == top:
                continue
            u = top
            while down[u]:
                u = down[u]
            total += g[u] + s[u] * w[top]
        if best is None or total < best:
            best = total
    print(best)


main()
