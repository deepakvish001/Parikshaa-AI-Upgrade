import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    total = 0
    for k in range(a, b + 1):
        buses = (n + k - 1) // k
        total += buses * k - n
    print(total)


main()
