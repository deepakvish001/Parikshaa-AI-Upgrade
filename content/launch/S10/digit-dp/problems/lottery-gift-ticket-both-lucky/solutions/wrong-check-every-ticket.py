import sys


def main():
    lo, hi, k, m = map(int, sys.stdin.read().split())
    good = 0
    for x in range(lo, hi + 1):
        if sum(map(int, str(x))) % m == 0 and sum(map(int, str(x + k))) % m == 0:
            good += 1
    print(good)


main()
