import sys


def count_stacks(n, d, m):
    total = 0
    k = 2
    rest = n - d
    while rest >= k * m:
        if rest % k == 0:  # viz: rows
            total += 1
        rest -= d * k
        k += 1
    return total


def main():
    n, d, m = map(int, sys.stdin.read().split())
    print(count_stacks(n, d, m))


main()
