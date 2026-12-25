import sys


def pay_ways(values, amount):
    ways = [1] + [0] * amount
    for v in values:
        for s in range(v, amount + 1):
            ways[s] = (ways[s] + ways[s - v]) % 1000000007
    return ways[amount]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(pay_ways(data[2:], data[1]))


main()
