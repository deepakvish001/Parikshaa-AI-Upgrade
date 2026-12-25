import sys
from bisect import bisect_left


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, q = d[0], d[1]
    t = sorted(tuple(d[2 + 3 * i:5 + 3 * i]) for i in range(n))
    xs = [v[0] for v in t]
    out = []
    for j in range(q):
        p, h = d[2 + 3 * n + 2 * j], d[3 + 3 * n + 2 * j]
        at = bisect_left(xs, p)
        out.append(min(f + r * (h + abs(x - p)) for x, f, r in t[max(0, at - 20):at + 20]))
    print(*out)


main()
