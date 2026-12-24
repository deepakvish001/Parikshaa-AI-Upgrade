import sys


def cheapest_trip(n, a, b, fee):
    # fee[i] is the fee of stop i, for i = 1..n; fee[0] is 0.
    big = 10**18
    cost = [0] + [big] * n
    for i in range(1, n + 1):
        best = big
        if i >= a:
            best = cost[i - a]
        if i >= b:
            best = min(best, cost[i - b])
        if best < big:
            cost[i] = best + fee[i]  # viz: stop
    return cost[n] if cost[n] < big else -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a, b = data[:3]
    print(cheapest_trip(n, a, b, [0] + data[3:]))


main()
