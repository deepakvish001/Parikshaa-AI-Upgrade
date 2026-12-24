import sys


def pass_fares(n, flights, queries):
    # flights is a list of (u, v, w), queries a list of (a, b, t). Return the answers in order.
    INF = 10 ** 12
    d = [[INF] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    for u, v, w in flights:
        d[u - 1][v - 1] = min(d[u - 1][v - 1], w) if u != v else 0
    waiting = [[] for _ in range(n + 1)]
    for index, (a, b, t) in enumerate(queries):
        waiting[t].append((index, a - 1, b - 1))
    found = {}
    for t in range(n + 1):
        if t > 0:
            k = t - 1
            dk = d[k]  # viz: open
            for i in range(n):
                via = d[i][k]
                if via < INF:
                    d[i] = [x if x <= via + y else via + y for x, y in zip(d[i], dk)]
        for index, a, b in waiting[t]:
            found[index] = d[a][b] if d[a][b] < INF else -1  # viz: answer
    return [found[i] for i in range(len(queries))]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    flights = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    at = 3 + 3 * m
    queries = [tuple(data[at + 3 * k:at + 3 * k + 3]) for k in range(q)]
    print("\n".join(map(str, pass_fares(n, flights, queries))))


main()
