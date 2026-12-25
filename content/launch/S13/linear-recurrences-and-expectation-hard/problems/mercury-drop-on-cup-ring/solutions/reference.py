import sys


MOD = 998244353


def expected_seconds(n, s, weights):
    # weights[i] = (p, q, u, v) of cup i, for i = 1..n-1. Return the expected time modulo MOD.
    # time(i) = a x + b y + c z + e, with x, y, z the times of the cups 1, 2 and n-1
    inverse = [0] + [pow(w, MOD - 2, MOD) for w in range(1, 101)]
    form = [(0, 0, 1, 0), (0, 0, 0, 0), (1, 0, 0, 0), (0, 1, 0, 0)]  # cups -1, 0, 1, 2
    for i in range(1, n):
        p, q, u, v = weights[i]
        total = p + q + u + v
        w = inverse[v]
        f2, f1, f0, g1 = form[i - 1 : i + 3]  # cups i-2, i-1, i, i+1
        now = [(total * m - p * a - q * b - u * g) * w % MOD for a, b, m, g in zip(f2, f1, f0, g1)]
        now[3] = (now[3] - total * w) % MOD
        form.append(now)  # viz: cup
    # cup n-1 is z, cup n is cup 0, cup n+1 is cup 1
    rows = [list(form[n]), list(form[n + 1]), list(form[n + 2])]
    rows[0][2] -= 1
    rows[2][0] -= 1
    for col in range(3):
        at = next(r for r in range(col, 3) if rows[r][col] % MOD)
        rows[col], rows[at] = rows[at], rows[col]
        w = pow(rows[col][col], MOD - 2, MOD)
        rows[col] = [a * w % MOD for a in rows[col]]
        for r in range(3):
            if r != col:
                f = rows[r][col]
                rows[r] = [(a - f * b) % MOD for a, b in zip(rows[r], rows[col])]
    x, y, z = [-row[3] for row in rows]
    a, b, c, e = form[s + 1]
    return (a * x + b * y + c * z + e) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[:2]
    weights = [None] + [tuple(data[i : i + 4]) for i in range(2, 4 * n - 2, 4)]
    print(expected_seconds(n, s, weights))


main()
