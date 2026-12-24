import sys


def smallest_tanks(n, legs, queries):
    # legs is a list of (u, v, length), queries a list of (a, b). Return the answers in order.
    INF = 10 ** 12
    d = [[INF] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    ends = []
    for u, v, w in legs:
        d[u - 1][v - 1] = min(d[u - 1][v - 1], w) if u != v else 0
        ends.append((u - 1, v - 1))
    for k in range(n):
        dk = d[k]  # viz: middle
        for i in range(n):
            via = d[i][k]
            if via < INF:
                d[i] = [x if x <= via or x <= y else (y if y > via else via) for x, y in zip(d[i], dk)]
    found = []
    for a, b in queries:
        if a == b:
            best = 0
        else:
            first = d[a - 1]
            last = [row[b - 1] for row in d]
            best = min([first[u] if first[u] > last[v] else last[v] for u, v in ends])
        found.append(best if best < INF else -1)  # viz: trip
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    legs = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    at = 3 + 3 * m
    queries = [(data[at + 2 * k], data[at + 2 * k + 1]) for k in range(q)]
    print("\n".join(map(str, smallest_tanks(n, legs, queries))))


main()
