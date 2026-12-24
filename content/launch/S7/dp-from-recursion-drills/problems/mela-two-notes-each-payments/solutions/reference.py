import sys


def pay_ways(values, amount):
    ways = [1] + [0] * amount
    for v in values:
        ways = [(ways[s] + (ways[s - v] if s >= v else 0) + (ways[s - 2 * v] if s >= 2 * v else 0)) % 1000000007 for s in range(amount + 1)]  # viz: token
    return ways[amount]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(pay_ways(data[2:], data[1]))


main()
