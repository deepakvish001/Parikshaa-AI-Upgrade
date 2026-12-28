import sys


def table(J, d, u):
    # covariance of (place, speed), both made of the 2d numbers (start, end)
    make = []
    for a, b in ((1 - u, u), (-1.0, 1.0)):
        for i in range(d):
            row = [0.0] * (2 * d)
            row[i], row[d + i] = a, b
            make.append(row)
    half = [[sum(r[k] * J[k][j] for k in range(2 * d)) for j in range(2 * d)] for r in make]
    return [[sum(h[k] * r[k] for k in range(2 * d)) for r in make] for h in half]


def spread_left(J, d, u):
    C = table(J, d, u)
    for p in range(d):
        for i in range(p + 1, 2 * d):
            f = C[i][p] / C[p][p]
            for j in range(p, 2 * d):
                C[i][j] -= f * C[p][j]
    return sum(C[d + i][d + i] for i in range(d))


def speed(J, d, u, z):
    # solve cov(place) w = z, then speed = cov(speed, place) w
    C = table(J, d, u)
    A = [C[i][:d] + [z[i]] for i in range(d)]
    for p in range(d):
        best = max(range(p, d), key=lambda i: abs(A[i][p]))
        A[p], A[best] = A[best], A[p]
        for i in range(d):
            if i != p:
                f = A[i][p] / A[p][p]
                A[i] = [x - f * y for x, y in zip(A[i], A[p])]
    w = [A[i][d] / A[i][i] for i in range(d)]
    return [sum(C[d + i][k] * w[k] for k in range(d)) for i in range(d)]


def measure(J, d, gap, M):
    total = 0.0
    for i in range(M + 1):
        weight = 1 if i in (0, M) else (4 if i % 2 else 2)
        total += weight * spread_left(J, d, i / M)
    C = table(J, d, 0.0)
    return total / (3 * M), sum(g * g for g in gap) + sum(C[d + i][d + i] for i in range(d))


def main():
    lines = [s.split() for s in sys.stdin.read().split("\n") if s.strip()]
    at = 1
    for _ in range(int(lines[0][0])):
        d, M, K, q = int(lines[at][0]), int(lines[at][1]), int(lines[at][2]), float(lines[at][3])
        rows = [[float(v) for v in r] for r in lines[at + 1:at + 3 + 3 * d]]
        at += 3 + 3 * d
        gap = [b - a for a, b in zip(rows[0], rows[1])]
        A, B, X = rows[2:2 + d], rows[2 + d:2 + 2 * d], rows[2 + 2 * d:]
        J = [A[i] + X[i] for i in range(d)] + [[X[k][i] for k in range(d)] + B[i] for i in range(d)]
        out = list(measure(J, d, gap, M))
        ends = []  # where the start e_j (from the mean) lands
        h = 1.0 / K
        for j in range(d):
            z = [1.0 if i == j else 0.0 for i in range(d)]
            for s in range(K):
                u = s * h
                a = speed(J, d, u, z)
                b = speed(J, d, u + h / 2, [x + h / 2 * y for x, y in zip(z, a)])
                c = speed(J, d, u + h / 2, [x + h / 2 * y for x, y in zip(z, b)])
                e = speed(J, d, u + h, [x + h * y for x, y in zip(z, c)])
                z = [x + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4) for x, k1, k2, k3, k4 in zip(z, a, b, c, e)]
            ends.append(z)
        N = [[0.0] * (2 * d) for _ in range(2 * d)]
        full = [[1.0 if i == j else 0.0 for j in range(d)] + ends[i] for i in range(d)]
        for i in range(2 * d):
            for j in range(2 * d):
                N[i][j] = sum(full[k][i] * A[k][l] * full[l][j] for k in range(d) for l in range(d))
        for i in range(d):
            N[d + i][d + i] += q
        out += measure(N, d, gap, M)
        print(" ".join("%.6f" % v for v in out))


main()
