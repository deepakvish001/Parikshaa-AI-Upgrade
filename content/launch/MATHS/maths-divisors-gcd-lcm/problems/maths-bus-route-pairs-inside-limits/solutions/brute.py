import sys


def main():
    g, l, lo, hi = map(int, sys.stdin.read().split())
    found, gap = 0, -1
    for a in range(lo, hi + 1):
        for b in range(a, hi + 1):
            x, y = a, b
            while y:
                x, y = y, x % y
            if x == g and a // x * b == l:
                found += 1
                if gap < 0 or b - a < gap:
                    gap = b - a
    print(found, gap)


main()
