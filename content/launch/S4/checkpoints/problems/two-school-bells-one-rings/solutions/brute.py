import sys


def main():
    a, b, t = map(int, sys.stdin.read().split())
    total = 0
    for minute in range(1, t + 1):
        if (minute % a == 0) != (minute % b == 0):
            total += 1
    print(total)


main()
