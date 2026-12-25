import sys


def main():
    a, b, s = map(int, sys.stdin.read().split())
    good = 0
    for x in range(1, a + 1):
        for y in range(1, b + 1):
            if x + y == s:
                good += 1
    low = 1
    for d in range(2, good + 1):
        if good % d == 0 and a * b % d == 0:
            low = d
    if good == 0:
        print(0, 1)
    else:
        print(good // low, a * b // low)


main()
