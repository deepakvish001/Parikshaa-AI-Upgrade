import sys


def cheapest_yatra(fee):
    # fee[i] is the fee of halt i, for i = 1..n; fee[0] is 0.
    n = len(fee) - 1
    big = 10**18
    cost = [0] + [big] * n
    last = [0] * (n + 1)
    for i in range(1, n + 1):
        for d in (1, 2, 3):
            if i >= d and last[i - d] != d and fee[i] + cost[i - d] < cost[i]:
                cost[i] = fee[i] + cost[i - d]
                last[i] = d
    return cost[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(cheapest_yatra([0] + data[1:]))


main()
