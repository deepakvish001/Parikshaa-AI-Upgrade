import sys


def main():
    n, a, b, p, q = map(int, sys.stdin.read().split())
    mod = 1000000007
    sides = [a % mod, b % mod]
    for i in range(2, n):
        sides.append((p * sides[i - 1] + q * sides[i - 2]) % mod)
    print(sum(x * x for x in sides[:n]) % mod)


main()
