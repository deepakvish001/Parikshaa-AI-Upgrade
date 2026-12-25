import sys
from math import gcd


def count_pieces(radius, cuts):
    # cuts is a list of (x1, y1, x2, y2). Return the number of pieces.
    known = set()
    done = []
    pieces = 1
    limit = radius * radius
    for x1, y1, x2, y2 in cuts:
        a, b = y2 - y1, x1 - x2
        c = a * x1 + b * y1
        g = gcd(a, b, c)
        if a < 0 or (a == 0 and b < 0):
            g = -g
        line = (a // g, b // g, c // g)
        a, b, c = line
        if c * c >= limit * (a * a + b * b) or line in known:
            continue
        seen = set()
        for d, e, f in done:
            det = a * e - d * b
            if det:
                px = c * e - f * b
                py = a * f - d * c
                if px * px + py * py < limit * det * det:
                    seen.add(px / det if b else py / det)
        pieces += 1 + len(seen)  # viz: add
        known.add(line)
        done.append(line)
    return pieces


def main():
    data = list(map(int, sys.stdin.read().split()))
    cuts = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(data[0])]
    print(count_pieces(data[1], cuts))


main()
