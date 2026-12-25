import sys
from itertools import permutations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    near = [[] for _ in range(n)]
    for i in range(1, n):
        u, w = d[i] - 1, d[n + i - 1]
        near[u].append((i, w))
        near[i].append((u, w))

    def solve(x, parent):
        values = [w + solve(y, x) for y, w in near[x] if y != parent]
        return min(max((k + v for k, v in enumerate(order, 1)), default=0) for order in permutations(values))

    print(*[solve(s, -1) for s in range(n)])


main()
