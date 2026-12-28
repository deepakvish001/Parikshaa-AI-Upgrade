import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, big = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sizes = [int(x) for x in data[at:at + n]]
        at += n
        for _ in range(m):
            row = [float(x) for x in data[at:at + n]]
            at += n
            pairs = [(math.log10(s), math.log10(y)) for s, y in zip(sizes, row) if y > 0]
            c = len(pairs)
            sx = math.fsum(x for x, _ in pairs)
            sy = math.fsum(y for _, y in pairs)
            sxx = math.fsum(x * x for x, _ in pairs)
            sxy = math.fsum(x * y for x, y in pairs)
            below = c * sxx - sx * sx
            slope = (c * sxy - sx * sy) / below
            start = (sxx * sy - sx * sxy) / below
            print("%.9e %.9e %.9e" % (-slope, 10 ** start, 10 ** (start + slope * math.log10(big))))


main()
