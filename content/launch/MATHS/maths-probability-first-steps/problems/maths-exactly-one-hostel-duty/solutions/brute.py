import sys


def main():
    L, R, a, b = map(int, sys.stdin.read().split())
    good = 0
    for roll in range(L, R + 1):
        duties = 0
        if roll % a == 0:
            duties += 1
        if roll % b == 0:
            duties += 1
        if duties == 1:
            good += 1
    total = R - L + 1
    x, y = good, total
    while y:
        x, y = y, x % y
    print(good // x, total // x)


main()
