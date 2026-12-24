import sys


def grid_report(n, lines):
    # lines is a list of (u, v, w). Return (dark, broken, priced, total).
    INF = 10 ** 18
    low = [INF] * (n + 1)
    low[1] = 0
    for _ in range(n - 1):
        changed = False
        for u, v, w in lines:
            if low[u] < INF and low[u] + w < low[v]:
                low[v] = low[u] + w
                changed = True
        if not changed:
            break
    out = [[] for _ in range(n + 1)]
    bad = [False] * (n + 1)
    queue = []
    for u, v, w in lines:
        out[u].append(v)
        if low[u] < INF and low[u] + w < low[v] and not bad[v]:
            bad[v] = True  # viz: seed
            queue.append(v)
    for x in queue:
        for y in out[x]:
            if not bad[y]:
                bad[y] = True  # viz: spread
                queue.append(y)
    dark = priced = total = 0
    for v in range(1, n + 1):
        if low[v] >= INF:
            dark += 1
        elif not bad[v]:
            priced += 1
            total += low[v]
    return dark, n - dark - priced, priced, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lines = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(*grid_report(n, lines))


main()
