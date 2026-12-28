import sys
from fractions import Fraction
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        cols = [[Fraction(data[at + i * n + j]) for i in range(m)] for j in range(n)]
        at += m * n
        rests, sizes, names = [], [], []
        for j, a in enumerate(cols):
            r = list(a)
            for b, size in zip(rests, sizes):
                f = sum(x * y for x, y in zip(a, b)) / size
                if f:
                    r = [x - f * y for x, y in zip(r, b)]
            size = sum(x * x for x in r)
            if size > sum(x * x for x in a) / 10 ** 18:
                top = max(abs(x) for x in r)
                r = [x / top for x in r]
                rests.append(r)
                sizes.append(sum(x * x for x in r))
                names.append(j)
        print(" ".join(str(v) for v in [len(names)] + names))
        if names:
            for i in range(m):
                print(" ".join("%.6f" % (float(r[i]) / math.sqrt(float(s))) for r, s in zip(rests, sizes)))


main()
