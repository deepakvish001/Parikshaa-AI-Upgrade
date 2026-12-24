import sys


def ring_zones(n, roads):
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    seen = [0] * (n + 1)
    ringed = 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        seen[start] = 1
        stack = [start]
        hubs = 0
        ends = 0
        while stack:
            u = stack.pop()
            hubs += 1
            ends += len(adj[u])  # viz: pop
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = 1
                    stack.append(v)
        if ends >= 2 * hubs:
            ringed += 1
    return ringed


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(ring_zones(n, roads))


main()
