import sys


def main():
    x, a, b, c = map(int, sys.stdin.read().split())
    total = 0
    while x > 1:
        if x % 3 == 0:
            x //= 3
            total += c
        elif x % 2 == 0:
            x //= 2
            total += b
        else:
            x -= 1
            total += a
    print(total)


main()
