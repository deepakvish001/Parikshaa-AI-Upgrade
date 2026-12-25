import sys


def main():
    lo, hi, m = map(int, sys.stdin.read().split())
    total = 0
    for x in range(lo, hi + 1):
        if sum(map(int, str(x))) % m == 0:
            total += x
    print(total % 1000000007)


main()
