import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    best = 0
    for cuts in combinations(range(1, n), k - 1):
        edges = [0, *cuts, n]
        worst = min(sum(a[l:r]) - max(a[l:r]) for l, r in zip(edges, edges[1:]))
        best = max(best, worst)
    print(best)


main()
