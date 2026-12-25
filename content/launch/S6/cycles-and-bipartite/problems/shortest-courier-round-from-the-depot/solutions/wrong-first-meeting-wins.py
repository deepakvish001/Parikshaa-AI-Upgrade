import sys


def shortest_round(n, roads):
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * (n + 1)
    first = [0] * (n + 1)
    dist[1] = 0
    order = [1]
    for u in order:
        for v in adj[u]:
            if dist[v] < 0:
                dist[v] = dist[u] + 1
                first[v] = v if u == 1 else first[u]  # viz: label
                order.append(v)
    for u in order:
        for v in adj[u]:
            if u != 1 and v != 1 and first[u] != first[v]:
                return dist[u] + dist[v] + 1
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(shortest_round(n, roads))


main()
