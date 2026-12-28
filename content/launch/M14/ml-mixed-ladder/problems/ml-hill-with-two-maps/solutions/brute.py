import sys


def top_direction(m):
    size = len(m)
    m = [row[:] for row in m]
    v = [[float(i == j) for j in range(size)] for i in range(size)]
    for _ in range(60):
        for p in range(size):
            for q in range(p + 1, size):
                if m[p][q] == 0:
                    continue
                x = (m[q][q] - m[p][p]) / (2 * m[p][q])
                tan = (1 if x >= 0 else -1) / (abs(x) + (x * x + 1) ** 0.5)
                c = 1 / (tan * tan + 1) ** 0.5
                s = tan * c
                for k in range(size):
                    m[k][p], m[k][q] = c * m[k][p] - s * m[k][q], s * m[k][p] + c * m[k][q]
                for k in range(size):
                    m[p][k], m[q][k] = c * m[p][k] - s * m[q][k], s * m[p][k] + c * m[q][k]
                for k in range(size):
                    v[k][p], v[k][q] = c * v[k][p] - s * v[k][q], s * v[k][p] + c * v[k][q]
    best = max(range(size), key=lambda i: m[i][i])
    return m[best][best], [row[best] for row in v]


def match_maps(a, b, w):
    total = sum(w)
    ma = [sum(k * p[j] for k, p in zip(w, a)) / total for j in range(3)]
    mb = [sum(k * p[j] for k, p in zip(w, b)) / total for j in range(3)]
    s, r = 0.0, [[float(i == j) for j in range(3)] for i in range(3)]
    if any(p != a[0] for p in a) and any(p != b[0] for p in b):
        h = [[sum(k * (p[i] - ma[i]) * (q[j] - mb[j]) for k, p, q in zip(w, a, b)) for j in range(3)] for i in range(3)]
        (xx, xy, xz), (yx, yy, yz), (zx, zy, zz) = h
        size, (e, x, y, z) = top_direction([
            [xx + yy + zz, yz - zy, zx - xz, xy - yx],
            [yz - zy, xx - yy - zz, xy + yx, zx + xz],
            [zx - xz, xy + yx, yy - xx - zz, yz + zy],
            [xy - yx, zx + xz, yz + zy, zz - xx - yy]])
        s = size / sum(k * (p[j] - ma[j]) ** 2 for k, p in zip(w, a) for j in range(3))
        r = [[1 - 2 * (y * y + z * z), 2 * (x * y - e * z), 2 * (x * z + e * y)],
             [2 * (x * y + e * z), 1 - 2 * (x * x + z * z), 2 * (y * z - e * x)],
             [2 * (x * z - e * y), 2 * (y * z + e * x), 1 - 2 * (x * x + y * y)]]
    move = [mb[i] - s * sum(r[i][j] * ma[j] for j in range(3)) for i in range(3)]
    bad = 0.0
    for k, p, q in zip(w, a, b):
        bad += k * sum((s * sum(r[i][j] * p[j] for j in range(3)) + move[i] - q[i]) ** 2 for i in range(3))
    return s, r, move, (bad / total) ** 0.5


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        a, b, w = [], [], []
        for _ in range(n):
            row = [float(x) for x in data[at:at + 7]]
            at += 7
            a.append(row[:3])
            b.append(row[3:6])
            w.append(row[6])
        s, r, move, misfit = match_maps(a, b, w)
        print("%.6f %.6f" % (s, misfit))
        for row in r + [move]:
            print(" ".join("%.6f" % (round(float(x), 9) + 0.0) for x in row))


main()
