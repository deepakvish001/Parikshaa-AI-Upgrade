import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, P, cut, kernel = int(next(data)), int(next(data)), int(next(data)), next(data)
        sigma, floor, keep = float(next(data)), float(next(data)), int(next(data))
        left = []
        for r in range(n):
            kind, p, digits = int(next(data)), float(next(data)), next(data)
            pixels = {x for x in range(P) if int(digits[x]) >= cut}
            if pixels:
                left.append((-p * sum(int(digits[x]) for x in pixels) / (9 * len(pixels)), r, kind, pixels))
        left.sort(key=lambda a: a[:2])

        def f(o):
            return 1 - o if kernel == "linear" else math.exp(-o * o / sigma)

        largest, decays, report = [], [], []
        for j, (s, r, kind, pixels) in enumerate(left):
            c, d = 0.0, 1.0
            for i in range(j):
                if left[i][2] != kind:
                    continue
                o = len(pixels & left[i][3]) / len(pixels | left[i][3])
                c = max(c, o)
                if largest[i] < 1:
                    d = min(d, f(o) / f(largest[i]))
            largest.append(c)
            decays.append(d)
            if -s * d >= floor:
                report.append((s * d, r))
        report = sorted(report)[:keep]
        print(len(left), "%.8f %.8f %.8f" % (-sum(a[0] for a in left), sum(largest), sum(decays)))
        print(len(report))
        for s, r in report:
            print(r, "%.8f" % -s)


main()
