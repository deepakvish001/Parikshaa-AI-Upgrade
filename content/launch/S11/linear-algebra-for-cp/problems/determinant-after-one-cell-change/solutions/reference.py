import sys


def changed_determinants(n, a, changes):
    P = 998244353

    def reduce(rows, cols):
        det, pivots = 1, []
        r = 0
        for c in range(cols):
            pick = next((k for k in range(r, len(rows)) if rows[k][c]), -1)
            if pick < 0:
                continue
            if pick != r:
                rows[r], rows[pick] = rows[pick], rows[r]
                det = -det
            det = det * rows[r][c] % P
            inv = pow(rows[r][c], P - 2, P)
            top = rows[r] = [x * inv % P for x in rows[r]]
            for k in range(len(rows)):
                f = rows[k][c]
                if f and k != r:
                    rows[k] = [(x - f * y) % P for x, y in zip(rows[k], top)]  # viz: clear
            pivots.append(c)
            r += 1
        return det % P, pivots

    rows = [list(a[i]) + [1 if j == i else 0 for j in range(n)] for i in range(n)]
    det, pivots = reduce(rows, n)
    cof = [[0] * n for _ in range(n)]
    if len(pivots) == n:
        cof = [[det * rows[j][n + i] % P for j in range(n)] for i in range(n)]
    else:
        if len(pivots) == n - 1:
            free = next(c for c in range(n) if c not in pivots)
            x = [0] * n
            x[free] = 1
            for k, c in enumerate(pivots):
                x[c] = -rows[k][free] % P
            y = rows[n - 1][n:]
            i0 = next(i for i in range(n) if y[i])
            minor = [[a[i][j] for j in range(n) if j != free] for i in range(n) if i != i0]
            value, found = reduce(minor, n - 1)
            if len(found) < n - 1:
                value = 0
            if (i0 + free) % 2:
                value = -value
            scale = value * pow(y[i0], P - 2, P) % P
            cof = [[scale * y[i] % P * x[j] % P for j in range(n)] for i in range(n)]
        det = 0
    out = []
    for i, j, v in changes:
        out.append((det + (v - a[i - 1][j - 1]) * cof[i - 1][j - 1]) % P)  # viz: answer
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    a = [data[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    at = 2 + n * n
    changes = [data[at + 3 * k:at + 3 * k + 3] for k in range(q)]
    print(*changed_determinants(n, a, changes))


main()
