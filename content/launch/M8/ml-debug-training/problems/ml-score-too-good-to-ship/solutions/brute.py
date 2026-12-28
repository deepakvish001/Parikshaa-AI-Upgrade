import sys


def solve(M, b):
    size = len(b)
    M = [row[:] + [q] for row, q in zip(M, b)]
    for c in range(size):
        p = max(range(c, size), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(size):
            if r != c:
                f = M[r][c] / M[c][c]
                M[r] = [a - f * z for a, z in zip(M[r], M[c])]
    return [M[c][size] / M[c][c] for c in range(size)]


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, k, keep = (int(next(data)) for _ in range(4))
        lam = float(next(data))
        fold = [int(next(data)) for _ in range(n)]
        rows, ys = [], []
        for _ in range(n):
            rows.append([float(next(data)) for _ in range(d)])
            ys.append(float(next(data)))
        total = 0.0
        for g in range(k):
            known = [i for i in range(n) if fold[i] != g]
            m = len(known)
            level = sum(ys[i] for i in known) / m
            spread_y = sum((ys[i] - level) ** 2 for i in known)
            stats, order = [], []
            for j in range(d):
                col = [rows[i][j] for i in known]
                mid = sum(col) / m
                square = sum((q - mid) ** 2 for q in col)
                if min(col) == max(col):
                    stats.append((mid, None))
                    order.append((0.0, j))
                    continue
                stats.append((mid, (square / m) ** 0.5))
                both = sum((q - mid) * (ys[i] - level) for q, i in zip(col, known))
                order.append((-round(abs(both) / (square * spread_y) ** 0.5, 11) if spread_y > 0 else 0.0, j))
            chosen = [j for _, j in sorted(order)[:keep]]

            def scaled(i):
                return [0.0 if stats[j][1] is None else (rows[i][j] - stats[j][0]) / stats[j][1] for j in chosen]

            Z = [scaled(i) for i in known]
            M = [[sum(z[a] * z[b] for z in Z) + (lam if a == b else 0) for b in range(keep)] for a in range(keep)]
            w = solve(M, [sum(z[a] * (ys[i] - level) for z, i in zip(Z, known)) for a in range(keep)])
            for i in range(n):
                if fold[i] == g:
                    total += (sum(a * b for a, b in zip(scaled(i), w)) + level - ys[i]) ** 2
        print("%.8f" % (total / n))


main()
