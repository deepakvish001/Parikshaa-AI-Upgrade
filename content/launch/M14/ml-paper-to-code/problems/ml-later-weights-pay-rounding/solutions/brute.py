import sys
import math


def solve(M, v):
    n = len(M)
    T = [row[:] + [b] for row, b in zip(M, v)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(T[k][i]))
        T[i], T[p] = T[p], T[i]
        for k in range(n):
            if k != i:
                f = T[k][i] / T[i][i]
                T[k] = [a - f * b for a, b in zip(T[k], T[i])]
    return [T[i][n] / T[i][i] for i in range(n)]


def near(v):
    return math.floor(v + 0.5)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, d, n, bits, percent = (int(v) for v in data[at:at + 5])
        at += 5
        W = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(r)]
        at += r * d
        X = [[int(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        H = [[sum(x[j] * x[k] for x in X) / n for k in range(d)] for j in range(d)]
        dead = [j for j in range(d) if all(x[j] == 0 for x in X)]
        for j in dead:
            H[j][j] = 1.0
        lam = percent / 100 * sum(H[j][j] for j in range(d)) / d
        for j in range(d):
            H[j][j] += lam
        # how the later weights answer to an error of one in column j
        reply = []
        for j in range(d):
            later = range(j + 1, d)
            reply.append(solve([[H[a][b] for b in later] for a in later], [H[a][j] for a in later]))
        top = 2 ** bits - 1
        bad = [0.0, 0.0]
        table = []
        for i in range(r):
            lo, hi = min(0.0, min(W[i])), max(0.0, max(W[i]))
            s, z = (1.0, 0) if hi == lo else ((hi - lo) / top, near(-lo / ((hi - lo) / top)))

            def code(v):
                return min(top, max(0, near(v / s) + z))

            w = [0.0 if j in dead else W[i][j] for j in range(d)]
            codes = []
            for j in range(d):
                c = code(w[j])
                codes.append(c)
                gap = w[j] - s * (c - z)
                for k in range(j + 1, d):
                    w[k] += gap * reply[j][k - j - 1]
            table.append(codes)
            for which, cs in enumerate(([code(v) for v in W[i]], codes)):
                for x in X:
                    bad[which] += sum(x[j] * (W[i][j] - s * (cs[j] - z)) for j in range(d)) ** 2
        print("%.8f %.8f %.8f" % (lam, bad[0] / (n * r), bad[1] / (n * r)))
        for codes in table:
            print(*codes)


main()
