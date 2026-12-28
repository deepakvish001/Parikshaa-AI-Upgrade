import sys


def two_slopes(coef, points):
    powers = [(2, 0), (1, 1), (0, 2), (1, 0), (0, 1), (0, 0)]
    out = []
    for x, y in points:
        east = north = 0.0
        for k, (p, q) in zip(coef, powers):
            if p > 0:
                east += k * p * x ** (p - 1) * y ** q
            if q > 0:
                north += k * q * x ** p * y ** (q - 1)
        out.append((east, north))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        coef = [float(v) for v in data[at + 1:at + 7]]
        at += 7
        flat = [float(v) for v in data[at:at + 2 * n]]
        at += 2 * n
        for east, north in two_slopes(coef, list(zip(flat[::2], flat[1::2]))):
            print("%.6f %.6f" % (east, north))


main()
