import sys
import math


def guess_area(f, a, b, u):
    n = len(u)
    heights = []
    for v in u:
        heights.append(f(a * (1 - v) + b * v))
    middle = math.fsum(heights) / n
    squares = math.fsum((h - middle) ** 2 for h in heights)
    return (b - a) * middle, (b - a) * math.sqrt(squares / (n - 1) / n)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, b = int(data[at]), float(data[at + 1]), float(data[at + 2])
        p, q, r, w = [float(x) for x in data[at + 3:at + 7]]
        at += 7
        u = [float(x) for x in data[at:at + n]]
        at += n
        area, error = guess_area(lambda x: p + q * x + r * math.sin(w * x), a, b, u)
        print("%.9f %.9f" % (area, error))


main()
