import sys


def cheapest_ride(fee):
    cost = fee[:]
    if len(fee) > 1:
        cost[1] += cost[0]
    for i in range(2, len(fee)):
        cost[i] += min(cost[i - 1], cost[i - 2])  # viz: stop
    return min(cost[-2:])


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(cheapest_ride(data[1:]))


main()
