import sys
import math


def slope_table(W, b, x):
    table = []
    for row, shift in zip(W, b):
        y = math.tanh(sum(w * v for w, v in zip(row, x)) + shift)
        table.append([(1 - y * y) * w for w in row])
    return table


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        W = [[float(v) for v in data[at + i * n:at + i * n + n]] for i in range(m)]
        at += m * n
        b = [float(v) for v in data[at:at + m]]
        at += m
        x = [float(v) for v in data[at:at + n]]
        at += n
        print(m, n)
        for row in slope_table(W, b, x) + [x]:
            print(" ".join("%.6f" % v for v in row))


main()
