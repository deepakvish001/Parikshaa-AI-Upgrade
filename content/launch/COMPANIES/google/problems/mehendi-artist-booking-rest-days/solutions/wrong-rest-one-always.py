import sys


def best_earnings(pay):
    low = -(1 << 60)
    free, first, second, tired = 0, low, low, low
    for money in pay:
        free, first, second, tired = max(free, first, second), free + money, first + money, low
    return max(free, first, second, tired)


def main():
    data = sys.stdin.read().split()
    print(best_earnings([int(x) for x in data[1:]]))


main()
