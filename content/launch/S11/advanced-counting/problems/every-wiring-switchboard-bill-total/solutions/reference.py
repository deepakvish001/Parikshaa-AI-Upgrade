import sys


def total_bill(n, price):
    # price[d] is the cost for a station with d cables, d = 1..n-1. Return the sum of all bills.
    mod = 1000000007
    inv = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inv[i] = (mod - mod // i) * inv[mod % i] % mod
    total = 0
    ways, power = 1, 1
    for d in range(n - 1, 0, -1):
        total = (total + price[d] * ways % mod * power) % mod  # viz: add
        power = power * (n - 1) % mod
        ways = ways * (d - 1) % mod * inv[n - d] % mod
    return total * n % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    price = [0] + data[1:]
    print(total_bill(n, price))


main()
