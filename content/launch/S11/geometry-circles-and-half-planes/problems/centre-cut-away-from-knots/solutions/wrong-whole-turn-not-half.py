import sys
from math import asin, atan2, hypot, pi


def widest_cut(knots):
    # knots is a list of (x, y). Return the best distance.
    polar = []
    far = []
    for x, y in knots:
        far.append(hypot(x, y))
        polar.append((atan2(y, x) % (2 * pi), far[-1]))
    low, high = 0.0, min(far)
    for _ in range(40):
        d = (low + high) / 2
        starts = []
        ends = []
        for angle, p in polar:
            half = asin(d / p)
            start = angle - half
            if start < 0:
                start += 2 * pi
            starts.append(start)
            ends.append(start + 2 * half)
        starts.sort()
        ends.sort()
        reach = max(0.0, ends[-1] - 2 * pi)
        free = max(reach, ends[-1]) < 2 * pi
        for start, before in zip(starts, [reach] + ends):
            if start > reach and start > before:
                free = True
                break
        if free:
            low = d
        else:
            high = d
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    knots = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    print("%.9f" % widest_cut(knots))


main()
