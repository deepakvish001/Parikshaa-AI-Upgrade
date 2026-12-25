import sys


P = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    near = [[] for _ in range(n)]
    for i in range(n - 1):
        a, b = data[1 + 2 * i] - 1, data[2 + 2 * i] - 1
        near[a].append(b)
        near[b].append(a)
    rest = data[2 * n - 1:]
    hundred = pow(100, P - 2, P)
    rows = []
    for v in range(n):
        x, y = rest[2 * v], rest[2 * v + 1]
        row = [0] * (n + 1)
        row[v] += 1
        row[n] = 1
        row[0] -= y * hundred
        walk = (100 - x - y) * hundred
        for u in near[v] or [v]:
            row[u] -= walk * pow(len(near[v] or [v]), P - 2, P)
        rows.append([value % P for value in row])
    for column in range(n):
        pivot = next(r for r in range(column, n) if rows[r][column])
        rows[column], rows[pivot] = rows[pivot], rows[column]
        inverse = pow(rows[column][column], P - 2, P)
        rows[column] = [value * inverse % P for value in rows[column]]
        for r in range(n):
            factor = rows[r][column]
            if r != column and factor:
                rows[r] = [(value - factor * top) % P for value, top in zip(rows[r], rows[column])]
    print(rows[0][n])


main()
