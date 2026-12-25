import sys


def count_records(days):
    # days[i] is a number of nights. Return a list with the count of clean records for each, modulo 998244353.
    mod = 998244353
    top = max(days)
    total = [0] * (top + 1)
    a, b, c, d, e, f = 1, 0, 0, 0, 0, 0
    for night in range(top + 1):
        total[night] = (a + b + c + d + e + f) % mod  # viz: night
        clean = a + b + c
        missed = d + e + f
        a, b, c, d, e, f = clean % mod, a, b, (missed + a) % mod, (d + b) % mod, (e + c) % mod
    return [total[n] for n in days]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(*count_records(data[1:]))


main()
