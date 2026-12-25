import sys


def shortest_round(n, roads):
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    best = -1
    for end in adj[1]:
        dist = [-1] * (n + 1)
        dist[1] = 0
        order = [1]
        for u in order:
            for v in adj[u]:
                if dist[v] < 0 and not (u == 1 and v == end):
                    dist[v] = dist[u] + 1
                    order.append(v)
        if dist[end] >= 0 and (best < 0 or dist[end] + 1 < best):
            best = dist[end] + 1
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(shortest_round(n, roads))


main()
