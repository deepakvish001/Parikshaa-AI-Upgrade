import sys


def cheapest_watch(cost):
    before, last = 0, 0
    for i, price in enumerate(cost):
        before, last = last, price + min(before, last)  # viz: night
    return min(before, last)


def main():
    data = sys.stdin.read().split()
    cost = [int(x) for x in data[1:]]
    print(cheapest_watch(cost))


main()
