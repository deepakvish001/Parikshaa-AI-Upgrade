import sys


def loss_answers(n, lines, queries):
    # lines is a list of (u, v, w), queries a list of (a, b). Return a list of answers.
    INF = 10 ** 12
    d = [[INF] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    for u, v, w in lines:
        if w < d[u - 1][v - 1]:
            d[u - 1][v - 1] = d[v - 1][u - 1] = w
    for k in range(n):
        dk = d[k]
        for i in range(n):
            row = d[i]
            via = row[k]
            for j in range(n):
                if via + dk[j] < row[j]:
                    row[j] = via + dk[j]  # viz: shorter
    return [d[a - 1][b - 1] if d[a - 1][b - 1] < INF else -1 for a, b in queries]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    lines = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    at = 3 + 3 * m
    queries = [(data[at + 2 * k], data[at + 2 * k + 1]) for k in range(q)]
    print("\n".join(map(str, loss_answers(n, lines, queries))))


main()
