import sys
import numpy as np


def one_step(ZW, ZU, zv, x, y, n0, eta, way):
    n, d = ZU.shape[0], x.shape[0]
    m = n / n0
    W = ZW / np.sqrt(d)
    U = ZU / np.sqrt(n)
    if way == "plain":
        v = zv / np.sqrt(n)
        rw, ru, rv = eta, eta, eta
    else:
        v = zv * np.sqrt(n0) / n
        rw, ru, rv = eta * m, eta, eta / m
    h1 = W @ x
    h2 = U @ h1
    f = float(v @ h2)
    g = f - y
    v2 = v - rv * g * h2
    W2 = W - rw * g * np.outer(U.T @ v2, x)
    U2 = U - ru * g * np.outer(v2, h1)
    return f, float(v2 @ (U2 @ (W2 @ x))) - f


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, n0 = int(data[at]), int(data[at + 1]), int(data[at + 2])
        eta, y = float(data[at + 3]), float(data[at + 4])
        at += 5
        x = np.array(data[at:at + d], dtype=np.float64)
        at += d
        ZW = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        ZU = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        zv = np.array(data[at:at + n], dtype=np.float64)
        at += n
        a, b = one_step(ZW, ZU, zv, x, y, n0, eta, "plain")
        c, e = one_step(ZW, ZU, zv, x, y, n0, eta, "mup")
        print("%.9f %.9f %.9f %.9f" % (a, b, c, e))


main()
