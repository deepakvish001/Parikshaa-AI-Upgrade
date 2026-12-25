import sys


def main():
    a, b, m = map(int, sys.stdin.read().split())
    for side in range(min(a, b, m), 0, -1):
        if a % side == 0 and b % side == 0:
            print(side, (a // side) * (b // side))
            return


main()
