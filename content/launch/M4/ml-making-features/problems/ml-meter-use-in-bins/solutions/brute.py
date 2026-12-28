import sys


def use_in_bins(old, new, q):
    s = sorted(old)
    n = len(s)
    borders = []
    for i in range(q + 1):
        k, rest = divmod(i * (n - 1), q)
        b = float(s[k])
        if rest:
            b = round(s[k] + (s[k + 1] - s[k]) * rest / q, 6)
        if not borders or b != borders[-1]:
            borders.append(b)
    groups = []
    for x in new:
        g = 0
        for b in borders[1:-1]:
            if x >= b:
                g += 1
        groups.append(g)
    return borders, groups


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        old = [int(x) for x in data[at:at + n]]
        at += n
        new = [int(x) for x in data[at:at + m]]
        at += m
        borders, groups = use_in_bins(old, new, q)
        print(" ".join("%.6f" % b for b in borders))
        print(" ".join(str(g) for g in groups))


main()
