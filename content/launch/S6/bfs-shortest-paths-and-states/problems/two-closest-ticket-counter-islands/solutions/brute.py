import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    counters = data[3:3 + k]
    rest = data[3 + k:]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = rest[2 * i], rest[2 * i + 1]
        adj[a].append(b)
        adj[b].append(a)
    special = set(counters)
    best = -1
    for s in counters:
        d = {s: 0}
        queue = [s]
        for u in queue:
            for v in adj[u]:
                if v not in d:
                    d[v] = d[u] + 1
                    queue.append(v)
        for t in special:
            if t != s and t in d and (best < 0 or d[t] < best):
                best = d[t]
    print(best)


main()
