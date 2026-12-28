import sys


def top_vector(M):
    # Jacobi: turn pairs of axes until the matrix is diagonal
    k = len(M)
    M = [r[:] for r in M]
    V = [[float(i == j) for j in range(k)] for i in range(k)]
    for _ in range(60):
        if sum(M[i][j] ** 2 for i in range(k) for j in range(i)) <= 1e-32 * sum(x * x for r in M for x in r):
            break
        for p in range(k):
            for q in range(p + 1, k):
                if M[p][q] == 0:
                    continue
                h = (M[q][q] - M[p][p]) / (2 * M[p][q])
                a = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (a * a + 1) ** 0.5
                s = a * c
                for r in M:
                    r[p], r[q] = c * r[p] - s * r[q], s * r[p] + c * r[q]
                M[p], M[q] = [c * x - s * y for x, y in zip(M[p], M[q])], [s * x + c * y for x, y in zip(M[p], M[q])]
                for r in V:
                    r[p], r[q] = c * r[p] - s * r[q], s * r[p] + c * r[q]
    best = max(range(k), key=lambda i: M[i][i])
    return [r[best] for r in V]


def fit(pairs):
    size = len(pairs)
    a = [sum(p[k] for p, _ in pairs) / size for k in range(3)]
    b = [sum(q[k] for _, q in pairs) / size for k in range(3)]
    S = [[sum((p[i] - a[i]) * (q[j] - b[j]) for p, q in pairs) for j in range(3)] for i in range(3)]
    (xx, xy, xz), (yx, yy, yz), (zx, zy, zz) = S
    w, x, y, z = top_vector([
        [xx + yy + zz, yz - zy, zx - xz, xy - yx],
        [yz - zy, xx - yy - zz, xy + yx, zx + xz],
        [zx - xz, xy + yx, yy - xx - zz, yz + zy],
        [xy - yx, zx + xz, yz + zy, zz - xx - yy]])
    R = [[w * w + x * x - y * y - z * z, 2 * (x * y - w * z), 2 * (x * z + w * y)],
         [2 * (x * y + w * z), w * w - x * x + y * y - z * z, 2 * (y * z - w * x)],
         [2 * (x * z - w * y), 2 * (y * z + w * x), w * w - x * x - y * y + z * z]]
    return R, [b[i] - sum(R[i][k] * a[k] for k in range(3)) for i in range(3)]


def move(R, t, p):
    return [sum(R[i][k] * p[k] for k in range(3)) + t[i] for i in range(3)]


def far(p, q):
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, keep, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = [[float(x) for x in data[at + 3 * i:at + 3 * i + 3]] for i in range(n + m)]
        at += 3 * (n + m)
        evening, morning = rows[:n], rows[n:]
        R, t = [[1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0]], [0.0, 0.0, 0.0]
        fits, old, used = 0, None, None
        while fits < rounds:
            found = []
            for i, p in enumerate(evening):
                now = move(R, t, p)
                d, j = min((far(now, q), j) for j, q in enumerate(morning))
                found.append((d, i, j))
            kept = sorted((i, j) for _, i, j in sorted(found)[:keep])
            if kept == old:
                break
            old = kept
            used = [(evening[i], morning[j]) for i, j in kept]
            R, t = fit(used)
            fits += 1
        error = (sum(far(move(R, t, p), q) for p, q in used) / keep) ** 0.5
        print(" ".join("%.6f" % x for r in R for x in r))
        print(" ".join("%.6f" % x for x in t))
        print("%d %.6f" % (fits, error))


main()
