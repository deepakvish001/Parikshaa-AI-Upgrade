import sys
from math import atan2, cos, hypot, pi, sin


def main():
    data = list(map(int, sys.stdin.read().split()))
    knots = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    angles = sorted(atan2(y, x) % pi for x, y in knots)
    angles.append(angles[0] + pi)
    gap, start = max((b - a, a) for a, b in zip(angles, angles[1:]))
    t = start + gap / 2
    print("%.9f" % min(abs(x * sin(t) - y * cos(t)) for x, y in knots))


main()
