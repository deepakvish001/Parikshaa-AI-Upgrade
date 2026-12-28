import sys
import math
from fractions import Fraction


def place(start, way, t):
    return [s + t * w for s, w in zip(start, way)]


def square(p, q):
    return sum((x - y) ** 2 for x, y in zip(p, q))


def nail_to_line(nail, start, way):
    left = square(nail, place(start, way, -1))
    mid = square(nail, start)
    right = square(nail, place(start, way, 1))
    bend = left + right - 2 * mid
    t = (left - right) / (2 * bend) if bend != 0 else Fraction(0)
    foot = place(start, way, t)
    return foot, math.sqrt(square(nail, foot))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        rows = [[Fraction(x) for x in data[at + i * d:at + (i + 1) * d]] for i in range(n + 2)]
        at += (n + 2) * d
        for nail in rows[2:]:
            foot, far = nail_to_line(nail, rows[0], rows[1])
            print(" ".join("%.6f" % float(v) for v in foot + [far]))


main()
