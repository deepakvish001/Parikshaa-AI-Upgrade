import sys


def triangle(m):
    # pairs (p, q) with p, q >= 0 and p + q <= m
    return int((m + 1) * (m + 2) / 2) if m >= 0 else 0


def cells_for_all(n, x, y, r):
    big = 10**10
    lx, ly, ls = -big, -big, -big
    hx, hy, hs = big, big, big
    for i in range(n):
        lx, hx = max(lx, x[i] - r[i]), min(hx, x[i] + r[i])  # viz: guard
        ly, hy = max(ly, y[i] - r[i]), min(hy, y[i] + r[i])
        ls, hs = max(ls, x[i] + y[i] - r[i]), min(hs, x[i] + y[i] + r[i])
    if lx > hx or ly > hy or ls > hs:
        return 0

    def upto(s):
        m = s - lx - ly
        w, h = hx - lx + 1, hy - ly + 1
        return triangle(m) - triangle(m - w) - triangle(m - h) + triangle(m - w - h)

    low = upto(ls - 1)  # viz: low
    return upto(hs) - low  # viz: high


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    print(cells_for_all(n, data[1::3], data[2::3], data[3::3]))


main()
