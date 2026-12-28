import sys
import math


def slope(a):
    if a > 700:
        return 1.0
    e = math.exp(a)
    return e / (1.0 + e)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, h, m = (int(v) for v in data[at:at + 4])
        at += 4
        W1, b, W2 = table(h, d), table(1, h)[0], table(m, h)
        X, V, U = table(n, d), table(n, d), table(n, m)
        for x, v, u in zip(X, V, U):
            s = [slope(b[k] + sum(W1[k][j] * x[j] for j in range(d))) for k in range(h)]
            J = [[sum(W2[i][k] * s[k] * W1[k][j] for k in range(h)) for j in range(d)] for i in range(m)]
            print(" ".join("%.9f" % sum(J[i][j] * v[j] for j in range(d)) for i in range(m)))
            print(" ".join("%.9f" % sum(J[i][j] * u[i] for i in range(m)) for j in range(d)))


main()
