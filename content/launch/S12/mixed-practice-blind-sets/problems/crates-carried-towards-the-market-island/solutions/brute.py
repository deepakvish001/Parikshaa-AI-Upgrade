import sys
from functools import lru_cache


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    adj = [[] for _ in range(n)]
    for i in range(1, n):
        p = data[i] - 1
        adj[i].append(p)
        adj[p].append(i)
    crates = tuple(data[n:2 * n])
    out = []
    for market in range(n):
        toward = [-1] * n
        todo = [market]
        for x in todo:
            for y in adj[x]:
                if y != toward[x]:
                    toward[y] = x
                    todo.append(y)

        def moves(state):
            for v in range(n):
                if v == market:
                    continue
                for k in range(1, state[v] + 1):
                    s = list(state)
                    s[v] -= k
                    s[toward[v]] += k
                    if toward[v] == market:
                        s[market] = 0
                    yield tuple(s)

        @lru_cache(maxsize=None)
        def wins(state):
            return any(not wins(s) for s in moves(state))

        start = list(crates)
        start[market] = 0
        out.append(sum(1 for s in moves(tuple(start)) if not wins(s)))
    print(*out)


main()
