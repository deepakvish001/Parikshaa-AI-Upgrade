import sys


def count_orders(a, b):
    # a[i], b[i] is the window of booth i+1. Return the count modulo 1000000007.
    n = len(a)
    mod = 1000000007
    row = [0] * n
    for length in range(1, n + 1):
        fits = [low <= length <= high for low, high in zip(a, b)]
        for left in range(n - length + 1):
            right = left + length - 1
            if length == 1:
                ways = 1 if fits[left] else 0
            else:
                ways = row[left + 1] if fits[left] else 0
                if fits[right]:
                    ways += row[left]
            row[left] = ways % mod  # viz: cell
    return row[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_orders(data[1::2], data[2::2]))


main()
