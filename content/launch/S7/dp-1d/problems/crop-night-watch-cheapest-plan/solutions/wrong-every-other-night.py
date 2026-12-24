import sys


def cheapest_watch(cost):
    return min(sum(cost[0::2]), sum(cost[1::2]))


def main():
    data = sys.stdin.read().split()
    cost = [int(x) for x in data[1:]]
    print(cheapest_watch(cost))


main()
