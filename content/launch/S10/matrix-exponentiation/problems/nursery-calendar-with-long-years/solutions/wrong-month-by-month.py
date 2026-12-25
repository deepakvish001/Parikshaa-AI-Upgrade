import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, k, d, y, g = data[:6]
    c = data[6:]
    mod = 1000000007
    year, month = 1, 0
    for _ in range(n):
        x = c[month] if month < m else d
        y, g = x * g % mod, (y + g) % mod
        month += 1
        length = m + 1 if year % k == 0 else m
        if month == length:
            month = 0
            year += 1
    print((y + g) % mod)


main()
