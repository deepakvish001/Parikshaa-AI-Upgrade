import sys
from bisect import bisect_left, bisect_right


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    mid = 2 + 2 * n
    rates = sorted(100 * a // b for a, b in zip(data[2:mid:2], data[3:mid:2]))
    for x, y in zip(data[mid::2], data[mid + 1::2]):
        start = bisect_left(rates, 100 * x // y)
        print(start, bisect_right(rates, 100 * x // y) - start)


main()
