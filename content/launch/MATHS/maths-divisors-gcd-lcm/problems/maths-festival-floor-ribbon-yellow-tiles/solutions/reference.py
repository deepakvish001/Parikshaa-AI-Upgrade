import sys


def yellow_tiles(n, m):
    # Return the number of yellow tiles the ribbon crosses on an n by m floor.
    x, y = n, m
    while y:
        x, y = y, x % y  # viz: gcd
    total = n // x + m // x
    if total % 2 == 0:
        return x * total // 2
    return x * (total - 1) // 2


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(yellow_tiles(data[1 + 2 * k], data[2 + 2 * k]))


main()
