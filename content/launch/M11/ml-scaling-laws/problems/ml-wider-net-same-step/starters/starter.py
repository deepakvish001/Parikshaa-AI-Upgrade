import sys
import numpy as np


def one_step(ZW, ZU, zv, x, y, n0, eta, way):
    pass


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
        print("%.6f %.6f %.6f %.6f" % (a, b, c, e))


main()
