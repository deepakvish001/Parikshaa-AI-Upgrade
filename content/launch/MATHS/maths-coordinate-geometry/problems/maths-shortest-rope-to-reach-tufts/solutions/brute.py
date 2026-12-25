import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, px, py = d[:4]
    pts = list(zip(d[4::2], d[5::2]))

    def inside(r):
        return sum(1 for x, y in pts if (x - px) ** 2 + (y - py) ** 2 <= r * r)

    lo, hi = 0, 3 * 10**9
    while lo < hi:
        mid = (lo + hi) // 2
        if inside(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    print(lo, inside(lo))


main()
