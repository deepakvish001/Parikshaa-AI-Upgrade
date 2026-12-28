import sys


def cost(x, a, w, c, lam):
    return sum(wi * (x - ai) ** 2 for ai, wi in zip(a, w)) + lam * abs(x - c)


def dip(lo, hi, a, w, c, lam):
    ends = [lo, hi]
    for _ in range(120):
        one, two = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        if cost(one, a, w, c, lam) <= cost(two, a, w, c, lam):
            hi = two
        else:
            lo = one
    return min((cost(x, a, w, c, lam), x) for x in ends + [(lo + hi) / 2])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        a = [float(x) for x in data[at:at + n]]
        w = [int(x) for x in data[at + n:at + 2 * n]]
        at += 2 * n
        for _ in range(q):
            c, lam, lo, hi = (float(x) for x in data[at:at + 4])
            at += 4
            found = []
            if lo <= c:
                found.append(dip(lo, min(hi, c), a, w, c, lam))
            if hi >= c:
                found.append(dip(max(lo, c), hi, a, w, c, lam))
            value, x = min(found)
            print("%.9f %.6f" % (x, value))


main()
