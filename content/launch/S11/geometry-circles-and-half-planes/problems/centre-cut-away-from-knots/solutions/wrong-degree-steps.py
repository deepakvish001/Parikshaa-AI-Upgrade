import sys
from math import cos, pi, sin


def main():
    data = list(map(int, sys.stdin.read().split()))
    knots = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    best = 0.0
    for k in range(1800):
        s, c = sin(k * pi / 1800), cos(k * pi / 1800)
        worst = 1e18
        for x, y in knots:
            d = abs(x * s - y * c)
            if d < worst:
                worst = d
                if worst <= best:
                    break
        best = max(best, worst)
    print("%.9f" % best)


main()
