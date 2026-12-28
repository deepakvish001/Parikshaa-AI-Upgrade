import sys


def smallest(m):
    n = len(m)
    vec = [[float(i == j) for j in range(n)] for i in range(n)]
    for _ in range(60):
        off = sum(m[i][j] ** 2 for i in range(n) for j in range(n) if i != j)
        if off < 1e-28 * sum(m[i][i] ** 2 for i in range(n)):
            break
        for p in range(n):
            for q in range(p + 1, n):
                if m[p][q] == 0:
                    continue
                h = (m[q][q] - m[p][p]) / (2 * m[p][q])
                tan = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (tan * tan + 1) ** 0.5
                s = tan * c
                for k in range(n):
                    a, b = m[k][p], m[k][q]
                    m[k][p], m[k][q] = c * a - s * b, s * a + c * b
                for k in range(n):
                    a, b = m[p][k], m[q][k]
                    m[p][k], m[q][k] = c * a - s * b, s * a + c * b
                for k in range(n):
                    a, b = vec[k][p], vec[k][q]
                    vec[k][p], vec[k][q] = c * a - s * b, s * a + c * b
    best = min(range(n), key=lambda i: m[i][i])
    return [vec[k][best] for k in range(n)]


def scaling(ps):
    mx = sum(p[0] for p in ps) / len(ps)
    my = sum(p[1] for p in ps) / len(ps)
    far = sum(((p[0] - mx) ** 2 + (p[1] - my) ** 2) ** 0.5 for p in ps) / len(ps)
    return mx, my, 2 ** 0.5 / far


def main():
    data = [float(a) for a in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = [data[at + 4 * i:at + 4 * i + 4] for i in range(n)]
        at += 4 * n
        ax, ay, s = scaling([r[:2] for r in rows])
        bu, bv, r2 = scaling([r[2:] for r in rows])
        table = [[0.0] * 9 for _ in range(9)]
        for x, y, u, v in rows:
            x, y, u, v = (x - ax) * s, (y - ay) * s, (u - bu) * r2, (v - bv) * r2
            for row in ([-x, -y, -1, 0, 0, 0, u * x, u * y, u], [0, 0, 0, -x, -y, -1, v * x, v * y, v]):
                for i in range(9):
                    for j in range(9):
                        table[i][j] += row[i] * row[j]
        g = smallest(table)
        # undo the photo's rescaling on the right, then the plate's on the left
        wide = [[g[3 * i] * s, g[3 * i + 1] * s, g[3 * i + 2] - s * (g[3 * i] * ax + g[3 * i + 1] * ay)] for i in range(3)]
        h = [[wide[0][j] / r2 + bu * wide[2][j] for j in range(3)], [wide[1][j] / r2 + bv * wide[2][j] for j in range(3)], wide[2]]
        size = sum(a * a for r in h for a in r) ** 0.5
        if h[2][0] * rows[0][0] + h[2][1] * rows[0][1] + h[2][2] < 0:
            size = -size
        h = [[a / size for a in r] for r in h]
        for r in h:
            print("%.9f %.9f %.9f" % tuple(r))
        for _ in range(m):
            x, y = data[at], data[at + 1]
            at += 2
            a, b, c = [r[0] * x + r[1] * y + r[2] for r in h]
            if c > 0:
                print("1 %.6f %.6f" % (a / c, b / c))
            else:
                print("0 0.000000 0.000000")


main()
