import sys


def main():
    n, m, k = map(int, sys.stdin.read().split())
    total = 0
    for i in range(1, n + 1):
        a, b = i, m
        while b:
            a, b = b, a % b
        if a == 1:
            total = (total + pow(i, k, 998244353)) % 998244353
    print(total)


main()
