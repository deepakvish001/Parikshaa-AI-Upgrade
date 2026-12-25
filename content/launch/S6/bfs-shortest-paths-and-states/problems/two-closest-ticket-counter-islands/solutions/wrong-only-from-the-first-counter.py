import sys


def closest_counters(n, routes, counters):
    every, counters = set(counters), counters[:1]
    # routes is a list of pairs. Return the smallest distance, or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b in routes:
        adj[a].append(b)
        adj[b].append(a)
    d = [-1] * (n + 1)
    owner = [0] * (n + 1)
    for s in counters:
        d[s] = 0
        owner[s] = s
    queue = list(counters)
    for u in queue:
        for v in adj[u]:
            if d[v] < 0:
                d[v] = d[u] + 1
                owner[v] = owner[u]  # viz: claim
                queue.append(v)
    found = [d[u] for u in every if d[u] > 0]
    return min(found) if found else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    counters = data[3:3 + k]
    rest = data[3 + k:]
    routes = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(closest_counters(n, routes, counters))


main()
