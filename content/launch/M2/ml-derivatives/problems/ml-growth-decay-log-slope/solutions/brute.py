import sys
import math


def slope_of_sum(kinds, a, b, x):
    total = 0.0
    for kind, p, q in zip(kinds, a, b):
        if kind == "exp":
            total += p * q * math.exp(q * x)
        elif kind == "log":
            total += p / x
        else:
            total += p * q * math.exp((q - 1) * math.log(x))
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, x = int(data[at]), float(data[at + 1])
        at += 2
        rows = data[at:at + 3 * n]
        at += 3 * n
        a = [float(v) for v in rows[1::3]]
        b = [float(v) for v in rows[2::3]]
        print("%.6f" % slope_of_sum(rows[0::3], a, b, x))


main()
