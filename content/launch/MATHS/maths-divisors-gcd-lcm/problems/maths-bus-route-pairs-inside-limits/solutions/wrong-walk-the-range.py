import sys


def main():
    g, l, lo, hi = map(int, sys.stdin.read().split())
    found, gap = 0, -1
    for a in range((lo + g - 1) // g * g, hi + 1, g):
        if l % a == 0:
            b = l // a * g if l % g == 0 else 0
            if a <= b <= hi:
                x, y = a, b
                while y:
                    x, y = y, x % y
                if x == g:
                    found += 1
                    gap = b - a
    print(found, gap)


main()
