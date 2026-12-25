import sys


def pairs(n, gates, runways, adj, off):
    seen = {off}
    total = 0
    for s in range(1, n + 1):
        if s in seen:
            continue
        seen.add(s)
        todo = [s]
        g = r = 0
        while todo:
            u = todo.pop()
            g += gates[u - 1]
            r += runways[u - 1]
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        total += g * r
    return total


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m = next(d), next(d)
    gates = [next(d) for _ in range(n)]
    runways = [next(d) for _ in range(n)]
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v = next(d), next(d)
        adj[u].append(v)
        adj[v].append(u)
    full = pairs(n, gates, runways, adj, 0)
    lost, who = min((pairs(n, gates, runways, adj, x) - full, x) for x in range(1, n + 1))
    print(-lost, who)


main()
