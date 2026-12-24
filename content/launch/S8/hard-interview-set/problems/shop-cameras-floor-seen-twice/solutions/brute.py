import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    c = [d[1 + 4 * i: 5 + 4 * i] for i in range(n)]
    xs = sorted({v for r in c for v in (r[0], r[2])})
    ys = sorted({v for r in c for v in (r[1], r[3])})
    area = 0
    for a, b in zip(xs, xs[1:]):
        for p, q in zip(ys, ys[1:]):
            over = sum(1 for r in c if r[0] <= a and b <= r[2] and r[1] <= p and q <= r[3])
            if over >= 2:
                area += (b - a) * (q - p)
    print(area)


main()
