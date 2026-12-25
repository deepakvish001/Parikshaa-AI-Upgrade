import sys
from bisect import bisect_left, bisect_right


def count_in_range(price, asks):
    # asks is a list of (low, high). Return one count for each.
    ordered = sorted(price)
    answers = []
    for low, high in asks:
        start = bisect_left(ordered, low)
        stop = bisect_right(ordered, high)
        answers.append(stop - start)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    price = data[2:2 + n]
    rest = data[2 + n:]
    asks = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print(*count_in_range(price, asks), sep="\n")


main()
