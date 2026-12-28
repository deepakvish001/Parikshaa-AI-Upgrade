import sys


def worst(a, s):
    return max(abs(1 - s * x) for x in a)


def narrow(a):
    lo, hi = 0.0, 2 / min(a)
    for _ in range(200):
        p, q = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        if worst(a, p) <= worst(a, q):
            hi = q
        else:
            lo = p
    s = (lo + hi) / 2
    return s, worst(a, s)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, s, k = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        rows = []
        for _ in range(4):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        a, b, w0, c = rows
        jumps = 0
        for i in range(d):
            gap = w0[i] - b[i]
            for _ in range(k):
                new = gap - s * a[i] * gap
                if gap > 0 > new or gap < 0 < new:
                    jumps += 1
                gap = new
        step, factor = narrow(a)
        scaled = narrow([x * y * y for x, y in zip(a, c)])[1]
        print("%d %.9f %.9f %.9f" % (jumps, step, factor, scaled))


main()
