import sys
import math


def times(P, Q):
    cols = list(zip(*Q))
    return [[sum(a * b for a, b in zip(row, col)) for col in cols] for row in P]


def flip(P):
    return [list(c) for c in zip(*P)]


def jacobi_root(M):
    k = len(M)
    a = [row[:] for row in M]
    v = [[1.0 if i == j else 0.0 for j in range(k)] for i in range(k)]
    size = sum(x * x for row in a for x in row)
    for _ in range(100):
        off = sum(a[i][j] ** 2 for i in range(k) for j in range(k) if i != j)
        if off <= 1e-30 * size:
            break
        for p in range(k):
            for q in range(p + 1, k):
                if a[p][q] == 0.0:
                    continue
                theta = (a[q][q] - a[p][p]) / (2 * a[p][q])
                tan = (1 if theta >= 0 else -1) / (abs(theta) + math.sqrt(theta * theta + 1))
                c = 1 / math.sqrt(tan * tan + 1)
                s = tan * c
                for i in range(k):
                    x, y = a[i][p], a[i][q]
                    a[i][p], a[i][q] = c * x - s * y, s * x + c * y
                for i in range(k):
                    x, y = a[p][i], a[q][i]
                    a[p][i], a[q][i] = c * x - s * y, s * x + c * y
                for i in range(k):
                    x, y = v[i][p], v[i][q]
                    v[i][p], v[i][q] = c * x - s * y, s * x + c * y
    power = [a[i][i] ** -0.25 for i in range(k)]
    return [[sum(v[i][z] * power[z] * v[j][z] for z in range(k)) for j in range(k)] for i in range(k)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, m, n, T = (int(x) for x in data[at:at + 4])
        eta, eps = float(data[at + 4]), float(data[at + 5])
        at += 6
        A = [[float(x) for x in data[at + i * m:at + i * m + m]] for i in range(N)]
        at += N * m
        Y = [[float(x) for x in data[at + i * n:at + i * n + n]] for i in range(N)]
        at += N * n
        W = [[0.0] * n for _ in range(m)]
        L = [[eps if i == j else 0.0 for j in range(m)] for i in range(m)]
        R = [[eps if i == j else 0.0 for j in range(n)] for i in range(n)]
        for step in range(T + 1):
            E = [[p - y for p, y in zip(a, b)] for a, b in zip(times(A, W), Y)]
            loss = sum(e * e for row in E for e in row) / (2 * N)
            if step == T:
                print("%.8f" % loss)
                break
            G = [[x / N for x in row] for row in times(flip(A), E)]
            more_l, more_r = times(G, flip(G)), times(flip(G), G)
            L = [[x + y for x, y in zip(a, b)] for a, b in zip(L, more_l)]
            R = [[x + y for x, y in zip(a, b)] for a, b in zip(R, more_r)]
            D = times(times(jacobi_root(L), G), jacobi_root(R))
            print("%.8f %.8f" % (loss, math.sqrt(sum(d * d for row in D for d in row))))
            W = [[w - eta * d for w, d in zip(a, b)] for a, b in zip(W, D)]
        print(" ".join("%.8f" % w for w in W[0]))
        print(" ".join("%.8f" % w for w in W[-1]))


main()
