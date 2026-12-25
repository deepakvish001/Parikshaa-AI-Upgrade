import sys


def inspected_routes(n, belts, check):
    # belts is a list of (a, b); check[0] is about station 1.
    mod = 1000000007
    graph = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for a, b in belts:
        graph[a].append(b)
        waiting[b] += 1
    raw = [0] * (n + 1)
    safe = [0] * (n + 1)
    raw[1] = 1
    order = [v for v in range(1, n + 1) if waiting[v] == 0]
    for u in order:
        if check[u - 1] == "1":
            safe[u], raw[u] = (safe[u] + raw[u]) % mod, 0  # viz: station
        for v in graph[u]:
            raw[v] = (raw[v] + raw[u]) % mod
            safe[v] = (safe[v] + safe[u]) % mod
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    return safe[n]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    belts = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(inspected_routes(n, belts, data[2]))


main()
