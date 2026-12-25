import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]

    def colour(left, right):
        value = 0
        for i in range(left, right):
            value ^= a[i]
        return value

    ways = 0
    for first in range(1, n):
        for second in range(first + k, n):
            if colour(0, first) == colour(first, second) == colour(second, n):
                ways += 1
    print(ways)


main()
