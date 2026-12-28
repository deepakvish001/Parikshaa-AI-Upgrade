import sys


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def tidy(p):
    size = dot(p[2][:3], p[2][:3]) ** 0.5
    a, b, c = [r[:3] for r in p]
    turn = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])
    if turn < 0:
        size = -size
    return [[x / size for x in r] for r in p]


def least(cols, b):
    # Gram-Schmidt, each column cleaned twice, then back substitution
    basis, r = [], [[0.0] * 3 for _ in range(3)]
    for j in range(3):
        c = cols[j][:]
        for _ in range(2):
            for i in range(j):
                k = dot(basis[i], c)
                r[i][j] += k
                c = [x - k * y for x, y in zip(c, basis[i])]
        r[j][j] = dot(c, c) ** 0.5
        basis.append([x / r[j][j] for x in c])
    out = [0.0] * 3
    for i in (2, 1, 0):
        k = dot(basis[i], b)
        out[i] = (k - sum(r[i][j] * out[j] for j in range(i + 1, 3))) / r[i][i]
        b = [x - k * y for x, y in zip(b, basis[i])]
    return out


def main():
    data = [float(a) for a in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        cams = []
        for _ in range(m):
            cams.append(tidy([data[at + 4 * i:at + 4 * i + 4] for i in range(3)]))
            at += 12
        for _ in range(n):
            views = []
            for j in range(m):
                if data[at] == 1:
                    views.append((cams[j], data[at + 1], data[at + 2]))
                at += 3
            if len(views) < 2:
                print("0 0.000000 0.000000 0.000000 0.000000")
                continue
            rows = []
            for p, u, v in views:
                rows.append([u * p[2][k] - p[0][k] for k in range(4)])
                rows.append([v * p[2][k] - p[1][k] for k in range(4)])
            place = least([[r[k] for r in rows] for k in range(3)], [-r[3] for r in rows])
            status, total = 1, 0.0
            for p, u, v in views:
                a, b, c = [dot(r, place + [1.0]) for r in p]
                if c <= 0:
                    status = 2
                total += (a / c - u) ** 2 + (b / c - v) ** 2
            print("%d %.6f %.6f %.6f %.6f" % (status, place[0], place[1], place[2], (total / len(views)) ** 0.5))


main()
