import sys
import math


def kern(a, b, g):
    return math.exp(-g * sum((p - q) ** 2 for p, q in zip(a, b)))


def jacobi(a):
    n = len(a)
    a = [r[:] for r in a]
    v = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for _ in range(60):
        if sum(a[i][j] ** 2 for i in range(n) for j in range(n) if i != j) < 1e-30:
            break
        for p in range(n):
            for q in range(p + 1, n):
                if abs(a[p][q]) < 1e-300:
                    continue
                th = 0.5 * math.atan2(2 * a[p][q], a[q][q] - a[p][p])
                c, s = math.cos(th), math.sin(th)
                for i in range(n):
                    x, y = a[i][p], a[i][q]
                    a[i][p], a[i][q] = c * x - s * y, s * x + c * y
                for i in range(n):
                    x, y = a[p][i], a[q][i]
                    a[p][i], a[q][i] = c * x - s * y, s * x + c * y
                for i in range(n):
                    x, y = v[i][p], v[i][q]
                    v[i][p], v[i][q] = c * x - s * y, s * x + c * y
    return [(a[j][j], [v[i][j] for i in range(n)]) for j in range(n)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d, k = [int(x) for x in data[at:at + 4]]
        g = float(data[at + 4])
        at += 5
        rows = []
        for _ in range(n + m):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        old, new = rows[:n], rows[n:]
        near = [sum(kern(a, b, g) for b in old) / n for a in old]
        grand = sum(near) / n
        table = [[kern(old[i], old[j], g) - near[i] - near[j] + grand for j in range(n)] for i in range(n)]
        pairs = sorted(jacobi(table), key=lambda p: -p[0])[:k]
        print(" ".join("%.8f" % p[0] for p in pairs))
        for z in new:
            mine = sum(kern(z, b, g) for b in old) / n
            row = [kern(z, old[i], g) - mine - near[i] + grand for i in range(n)]
            out = []
            for lam, vec in pairs:
                flip = 1 if vec[0] > 0 else -1
                out.append(flip * sum(r * e for r, e in zip(row, vec)) / math.sqrt(lam))
            print(" ".join("%.8f" % x for x in out))


main()
