import sys
from math import gcd


def main():
    d = list(map(int, sys.stdin.read().split()))
    pts = list(zip(d[1::2], d[2::2]))
    steps = [(c - a, e - b) for (a, b), (c, e) in zip(pts, pts[1:])]
    best, first = 0, 0
    for i, (a, b) in enumerate(steps):
        j = i
        while j < len(steps) and a * steps[j][1] == b * steps[j][0] and a * steps[j][0] + b * steps[j][1] > 0:
            j += 1
        if j - i > best:
            best, first = j - i, i
    a, b = steps[first]
    g = gcd(a, b)
    print(best, a // g, b // g)


main()
