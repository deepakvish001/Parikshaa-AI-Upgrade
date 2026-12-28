import sys


def solve(A, r):
    m = len(r)
    M = [row[:] + [v] for row, v in zip(A, r)]
    for c in range(m):
        p = max(range(c, m), key=lambda i: abs(M[i][c]))
        M[c], M[p] = M[p], M[c]
        for i in range(m):
            if i != c:
                f = M[i][c] / M[c][c]
                M[i] = [a - f * b for a, b in zip(M[i], M[c])]
    return [M[i][m] / M[i][i] for i in range(m)]


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        n, d, q = map(int, head[:3])
        rows, rents = [], []
        for _ in range(n):
            v = list(map(float, read().split()))
            rows.append(v[:d])
            rents.append(v[d])
        top = [max(abs(r[j]) for r in rows) for j in range(d)]
        rows = [[r[j] / top[j] for j in range(d)] + [1.0] for r in rows]
        weight = [1.0] * n
        for _ in range(40):
            A = [[sum(h * r[i] * r[j] for h, r in zip(weight, rows)) for j in range(d + 1)] for i in range(d + 1)]
            right = [sum(h * r[i] * v for h, r, v in zip(weight, rows, rents)) for i in range(d + 1)]
            w = solve(A, right)
            weight = [1 / max(0.001, abs(v - sum(a * b for a, b in zip(w, r)))) for r, v in zip(rows, rents)]
        out = []
        for _ in range(q):
            v = list(map(float, read().split()))
            out.append(sum(w[j] * v[j] / top[j] for j in range(d)) + w[d])
        print(" ".join("%.9f" % v for v in out))


main()
