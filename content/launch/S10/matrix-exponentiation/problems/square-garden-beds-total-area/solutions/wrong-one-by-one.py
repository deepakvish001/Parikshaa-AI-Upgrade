import sys


def main():
    n, a, b, p, q = map(int, sys.stdin.read().split())
    mod = 1000000007
    old, new = a % mod, b % mod
    total = old * old % mod
    for _ in range(n - 1):
        total = (total + new * new) % mod
        old, new = new, (p * new + q * old) % mod
    print(total)


main()
