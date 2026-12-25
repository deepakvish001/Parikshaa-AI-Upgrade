import sys
from functools import lru_cache


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    a = data[n + 1:]
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    target = {}
    for v in range(1, n + 1):
        if depth[v] >= d:
            u = v
            for _ in range(d):
                u = parent[u]
            target[v] = u

    def moves(state):
        for v, u in target.items():
            for r in range(1, state[v - 1] + 1):
                nxt = list(state)
                nxt[v - 1] -= r
                nxt[u - 1] += r
                yield tuple(nxt)

    @lru_cache(maxsize=None)
    def wins(state):
        return any(not wins(s) for s in moves(state))

    print(sum(1 for s in moves(tuple(a)) if not wins(s)))


main()
