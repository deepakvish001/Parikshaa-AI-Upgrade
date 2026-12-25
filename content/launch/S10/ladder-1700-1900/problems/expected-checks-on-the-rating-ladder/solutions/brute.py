import sys


M = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    rows = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    for k in range(q):
        s, t = data[2 + 3 * n + 2 * k], data[3 + 3 * n + 2 * k]
        system = []
        for i in range(t):
            a, b, c = rows[i]
            row = [0] * (t + 1)
            row[i] = (row[i] + a + b + c) % M
            if i + 1 < t:
                row[i + 1] = (row[i + 1] - a) % M
            if i > 0:
                row[i - 1] = (row[i - 1] - b) % M
            row[0] = (row[0] - c) % M
            row[t] = 100
            system.append(row)
        for col in range(t):
            pivot = next(r for r in range(col, t) if system[r][col])
            system[col], system[pivot] = system[pivot], system[col]
            inv = pow(system[col][col], M - 2, M)
            system[col] = [v * inv % M for v in system[col]]
            for r in range(t):
                f = system[r][col]
                if r != col and f:
                    system[r] = [(u - f * v) % M for u, v in zip(system[r], system[col])]
        print(system[s][t])


main()
