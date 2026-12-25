import sys


def main():
    lo, hi = map(int, sys.stdin.read().split())
    good = 0
    for x in range(lo, hi + 1):
        s = str(x)
        for cut in range(1, len(s)):
            if sum(map(int, s[:cut])) == sum(map(int, s[cut:])):
                good += 1
                break
    print(good)


main()
