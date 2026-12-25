import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    ranges = [range(data[2 + 2 * i], data[3 + 2 * i] + 1) for i in range(n)]
    total = 0
    for levels in product(*ranges):
        if all(abs(x - y) >= d for x, y in zip(levels, levels[1:])):
            total += 1
    print(total % 1000000007)


main()
