import sys
import math


def slope(name, z):
    if name == "relu":
        return 1.0 if z > 0 else 0.0
    if abs(z) > 700:
        return 0.0
    return 1.0 / (2.0 + math.exp(z) + math.exp(-z))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, n, m = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        for i in range(n):
            row = []
            for j in range(m):
                z = float(data[at + i * m + j])
                g = float(data[at + n * m + i * m + j])
                row.append(g * slope(name, z) + 0.0)
            print(" ".join("%.6f" % v for v in row))
        at += 2 * n * m


main()
