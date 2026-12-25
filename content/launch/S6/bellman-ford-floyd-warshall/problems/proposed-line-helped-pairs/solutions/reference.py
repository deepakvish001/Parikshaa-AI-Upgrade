import sys


def helped_pairs(n, lines, proposals):
    # lines and proposals are lists of (u, v, w). Return a list of counts.
    INF = 10 ** 12
    d = [[INF] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    for u, v, w in lines:
        if u != v and w < d[u - 1][v - 1]:
            d[u - 1][v - 1] = d[v - 1][u - 1] = w
    for k in range(n):
        dk = d[k]
        for i in range(n):
            via = d[i][k]
            if via < INF:
                d[i] = [x if x <= via + y else via + y for x, y in zip(d[i], dk)]
    answers = []
    for a, b, w in proposals:
        da, db = d[a - 1], d[b - 1]
        helped = 0
        for x in range(n):
            left, right, row = da[x] + w, db[x] + w, d[x]
            for y in range(x + 1, n):
                if left + db[y] < row[y] or right + da[y] < row[y]:
                    helped += 1  # viz: gain
        answers.append(helped)  # viz: done
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rows = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m + q)]
    print("\n".join(map(str, helped_pairs(n, rows[:m], rows[m:]))))


main()
