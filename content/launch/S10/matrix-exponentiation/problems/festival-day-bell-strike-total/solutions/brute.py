import sys


def main():
    x, y, p, q, f, g, c = map(int, sys.stdin.read().split())
    mod = 1000000007
    last = f + g * (c - 1)
    now, after = x % mod, y % mod
    total = 0
    for day in range(1, last + 1):
        if day >= f and (day - f) % g == 0:
            total += now
        now, after = after, (p * after + q * now) % mod
    print(total % mod)


main()
