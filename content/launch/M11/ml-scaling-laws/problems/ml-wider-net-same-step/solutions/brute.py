import sys
import math


def forward(W, U, v, x):
    h1 = [sum(w * a for w, a in zip(row, x)) for row in W]
    h2 = [sum(u * a for u, a in zip(row, h1)) for row in U]
    return h1, h2, sum(a * b for a, b in zip(v, h2))


def step(ZW, ZU, zv, x, y, n0, eta, way):
    n, d = len(ZU), len(x)
    m = n / n0
    W = [[z / math.sqrt(d) for z in row] for row in ZW]
    U = [[z / math.sqrt(n) for z in row] for row in ZU]
    if way == "plain":
        v = [z / math.sqrt(n) for z in zv]
        rw, ru, rv = eta, eta, eta
    else:
        v = [z * math.sqrt(n0) / n for z in zv]
        rw, ru, rv = eta * m, eta, eta / m
    h1, h2, f = forward(W, U, v, x)
    g = f - y
    back = [sum(U[i][j] * v[i] for i in range(n)) for j in range(n)]
    W2 = [[W[i][k] - rw * g * back[i] * x[k] for k in range(d)] for i in range(n)]
    U2 = [[U[i][j] - ru * g * v[i] * h1[j] for j in range(n)] for i in range(n)]
    v2 = [v[i] - rv * g * h2[i] for i in range(n)]
    return f, forward(W2, U2, v2, x)[2] - f


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, n0 = int(data[at]), int(data[at + 1]), int(data[at + 2])
        eta, y = float(data[at + 3]), float(data[at + 4])
        at += 5
        x = [float(v) for v in data[at:at + d]]
        at += d
        ZW = [[float(v) for v in data[at + i * d:at + (i + 1) * d]] for i in range(n)]
        at += n * d
        ZU = [[float(v) for v in data[at + i * n:at + (i + 1) * n]] for i in range(n)]
        at += n * n
        zv = [float(v) for v in data[at:at + n]]
        at += n
        a, b = step(ZW, ZU, zv, x, y, n0, eta, "plain")
        c, e = step(ZW, ZU, zv, x, y, n0, eta, "mup")
        print("%.9f %.9f %.9f %.9f" % (a, b, c, e))


main()
