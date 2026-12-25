import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, k, r = next(d), next(d), next(d), next(d)
    crates = [next(d) for _ in range(n)]
    runs = {next(d) - 1 for _ in range(r)}
    edges = [(next(d) - 1, next(d) - 1) for _ in range(m)]
    reach = [[i == j for j in range(n)] for i in range(n)]
    for u, v in edges:
        reach[u][v] = True
    for x in range(n):
        for i in range(n):
            for j in range(n):
                if reach[i][x] and reach[x][j]:
                    reach[i][j] = True
    best = -1
    seen = {(0, 1, 0)}
    stack = [(0, 1, 0)]
    while stack:
        at, mask, used = stack.pop()
        if at in runs:
            best = max(best, sum(crates[i] for i in range(n) if mask >> i & 1))
        for u, v in edges:
            if u == at:
                cost = used + (0 if reach[v][u] else 1)
                state = (v, mask | 1 << v, cost)
                if cost <= k and state not in seen:
                    seen.add(state)
                    stack.append(state)
    print(best)


main()
