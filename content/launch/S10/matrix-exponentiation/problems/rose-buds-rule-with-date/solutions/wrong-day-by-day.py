import sys


def main():
    n, a, b, p, q, r, s = map(int, sys.stdin.read().split())
    mod = 1000000007
    days = [a % mod, b % mod]
    for d in range(3, n + 1):
        days = [days[1], (p * days[1] + q * days[0] + r * d + s) % mod]
    print(days[0] if n == 1 else days[1])


main()
