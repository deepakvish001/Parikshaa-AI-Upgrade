import sys


def best_stitching(earn):
    rest, one, two = 0, 0, 0
    for i, money in enumerate(earn):
        rest, one, two = max(rest, one, two), rest + money, one + money  # viz: day
    return max(rest, one, two)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_stitching(data[1:]))


main()
