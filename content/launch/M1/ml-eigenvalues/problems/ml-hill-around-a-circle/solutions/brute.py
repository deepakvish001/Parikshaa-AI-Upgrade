import sys
import math


def height(p, q, r, R, a):
    x, y = R * math.cos(a), R * math.sin(a)
    return p * x * x + q * x * y + r * y * y


def climb(p, q, r, a):
    x, y = math.cos(a), math.sin(a)
    return (2 * p * x + q * y) * -y + (q * x + 2 * r * y) * x


def one_peg(p, q, r, R):
    if q == 0:
        a = 0.0
        if p == r:
            return p * R * R, p * R * R, 0.0
    else:
        lo, hi = 0.0, math.pi / 2
        for _ in range(60):
            mid = (lo + hi) / 2
            if (climb(p, q, r, mid) > 0) == (q > 0):
                lo = mid
            else:
                hi = mid
        a = (lo + hi) / 2
    b = a + math.pi / 2
    one, two = height(p, q, r, R, a), height(p, q, r, R, b)
    if one > two:
        return one, two, math.degrees(a)
    return two, one, math.degrees(b)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, q, r = (int(x) for x in data[1 + 4 * i:4 + 4 * i])
        print("%.6f %.6f %.6f" % one_peg(p, q, r, float(data[4 + 4 * i])))


main()
