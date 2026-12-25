import sys


def min_cost(R, C, K, T, W, cost):
    S, E, INF = 0, 1, 10**9
    graph = [[] for _ in range(2 + R * C * K)]

    def link(a, b, there, back):
        graph[a].append([b, there, len(graph[b])])
        graph[b].append([a, back, len(graph[a]) - 1])

    shift = T - K
    base = 0
    for p in range(R * C):
        black = (p // C + p % C) % 2 == 1
        table = cost[p][::-1] if black else cost[p]
        chain = [S] + [2 + p * K + t for t in range(K)] + [E]
        for x in range(K + 1):
            link(chain[x], chain[x + 1], table[x], 0)
        for t in range(1, K):
            link(chain[t + 1], chain[t], INF, 0)  # viz: patch
    for p in range(R * C):
        for q in ([p + 1] if p % C + 1 < C else []) + ([p + C] if p + C < R * C else []):
            a, b = (p, q) if (p // C + p % C) % 2 == 0 else (q, p)  # viz: pair
            for t in range(-2 * K, 3 * K + 1):
                u = S if t <= 0 else E if t > K else 2 + a * K + t - 1
                v = S if t - shift <= 0 else E if t - shift > K else 2 + b * K + t - shift - 1
                if u == v:
                    continue
                if u < 2 and v < 2:
                    base += W
                else:
                    link(u, v, W, W)

    def levels():
        level = [-1] * len(graph)
        level[E] = 0
        queue = [E]
        for at in queue:
            for to, _, back in graph[at]:
                if level[to] < 0 and graph[to][back][1] > 0:
                    level[to] = level[at] + 1
                    queue.append(to)
        return level

    def push(at, limit):
        if at == E:
            return limit
        edges = graph[at]
        while pointer[at] < len(edges):
            edge = edges[pointer[at]]
            to = edge[0]
            if edge[1] > 0 and level[to] == level[at] - 1:
                got = push(to, edge[1] if edge[1] < limit else limit)
                if got:
                    edge[1] -= got
                    graph[to][edge[2]][1] += got
                    return got
            pointer[at] += 1
        level[at] = -1
        return 0

    flow = 0
    while True:
        level = levels()
        if level[S] < 0:
            return base + flow
        pointer = [0] * len(graph)
        got = push(S, INF)
        while got:
            flow += got
            got = push(S, INF)


def main():
    data = sys.stdin.read().split()
    R, C, K, T, W = map(int, data[:5])
    cost = [[int(v) for v in data[5 + p * (K + 1):5 + (p + 1) * (K + 1)]] for p in range(R * C)]
    print(min_cost(R, C, K, T, W, cost))


main()
