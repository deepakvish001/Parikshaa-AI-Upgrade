import sys


def main():
    n, limit, m = map(int, sys.stdin.read().split())
    total = 0
    for k in range(1, limit + 1):
        a, b = n, k
        while b:
            a, b = b, a % b
        if n // a >= m:
            total += 1
    print(total)


main()
