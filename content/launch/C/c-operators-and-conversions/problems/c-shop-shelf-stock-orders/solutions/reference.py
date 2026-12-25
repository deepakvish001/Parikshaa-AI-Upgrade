import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    have, q = data[0], data[1]
    for order in data[2:2 + q]:
        sign = (order > have) - (order < have)
        new = have - order
        if new < 0:
            print(sign, "NO", -new)
        elif new > 4000000000:
            print(sign, "FULL", have)
        else:
            have = new
            print(sign, "OK", have)


main()
