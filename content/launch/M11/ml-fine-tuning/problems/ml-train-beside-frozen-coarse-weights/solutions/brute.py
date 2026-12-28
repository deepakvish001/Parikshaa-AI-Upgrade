import sys


def outputs(H, A, B, s, X):
    out, mids = [], []
    for x in X:
        z = [sum(a * v for a, v in zip(row, x)) for row in A]
        mids.append(z)
        out.append([sum(h * v for h, v in zip(H[i], x)) + s * sum(b * q for b, q in zip(B[i], z)) for i in range(len(H))])
    return out, mids


def loss_of(P, Y):
    return sum((p - y) ** 2 for a, b in zip(P, Y) for p, y in zip(a, b)) / (len(Y) * len(Y[0]))


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(rows[0][0])):
        m, n, r, k, block, alpha = (int(x) for x in rows[at][:6])
        lr = float(rows[at][6])
        levels = [float(x) for x in rows[at + 1]]
        at += 2
        mats = []
        for size in (m, r, m, k, k):
            mats.append([[float(x) for x in row] for row in rows[at:at + size]])
            at += size
        W, A, B, X, Y = mats
        H = [[0.0] * n for _ in range(m)]
        worst = 0.0
        for first in range(0, m * n, block):
            places = [divmod(p, n) for p in range(first, min(m * n, first + block))]
            top = max(abs(W[i][j]) for i, j in places)
            for i, j in places:
                if top > 0:
                    pick = levels[0]
                    for v in levels[1:]:
                        if abs(W[i][j] / top - v) < abs(W[i][j] / top - pick) - 1e-9:
                            pick = v
                    H[i][j] = top * pick
                worst = max(worst, abs(H[i][j] - W[i][j]))
        s = alpha / r
        P, Z = outputs(H, A, B, s, X)
        gA = [[0.0] * n for _ in range(r)]
        gB = [[0.0] * r for _ in range(m)]
        for e in range(k):
            for i in range(m):
                pull = 2 * (P[e][i] - Y[e][i]) / (k * m) * s
                for q in range(r):
                    gB[i][q] += pull * Z[e][q]
                    back = pull * B[i][q]
                    for j in range(n):
                        gA[q][j] += back * X[e][j]
        A2 = [[A[q][j] - lr * gA[q][j] for j in range(n)] for q in range(r)]
        B2 = [[B[i][q] - lr * gB[i][q] for q in range(r)] for i in range(m)]
        after = loss_of(outputs(H, A2, B2, s, X)[0], Y)
        print("%.8f %.8f %.8f" % (worst, loss_of(P, Y), after))
        for row in A2 + B2:
            print(" ".join("%.8f" % x for x in row))


main()
