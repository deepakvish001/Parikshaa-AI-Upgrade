import sys


def main():
    a, b = map(int, sys.stdin.read().split())
    total, side = 0, 0
    while a and b:
        side = min(a, b)
        total += 1
        if a >= b:
            a -= b
        else:
            b -= a
    print(total, side)


main()
