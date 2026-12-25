import sys


def route_pairs(g, l, lo, hi):
    # Return (number of pairs, smallest b - a), or (0, -1).
    if l % g:
        return 0, -1
    n = l // g
    found, gap = 0, -1
    p = 1
    while p * p <= n:
        if n % p == 0:  # viz: try
            q = n // p
            x, y = p, q
            while y:
                x, y = y, x % y
            if x == 1 and lo <= g * p and g * q <= hi:
                found += 1
                gap = g * (q - p)
        p += 1
    return found, gap


def main():
    print(*route_pairs(*map(int, sys.stdin.read().split())))


main()
