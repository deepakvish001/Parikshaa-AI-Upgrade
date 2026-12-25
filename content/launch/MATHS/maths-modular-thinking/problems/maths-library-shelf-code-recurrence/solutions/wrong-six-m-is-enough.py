import sys


def shelf_codes(m, p, q, a, b, wanted):
    # Return the codes of the shelves numbered in wanted (from 1).
    first = [-1] * (m * m)
    codes = []
    x, y = a, b
    while first[x * m + y] < 0 and len(codes) < 6 * m:
        first[x * m + y] = len(codes)
        codes.append(x)  # viz: shelf
        x, y = y, (p * y + q * x) % m
    start = first[x * m + y]
    period = len(codes) - start
    out = []
    for n in wanted:
        i = n - 1
        if i >= len(codes):
            i = start + (i - start) % period
        out.append(codes[i])
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, p, q, a, b, t = data[:6]
    print(*shelf_codes(m, p, q, a, b, data[6:6 + t]))


main()
