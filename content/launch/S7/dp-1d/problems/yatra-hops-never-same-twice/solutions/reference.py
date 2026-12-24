import sys


def cheapest_yatra(fee):
    # fee[i] is the fee of halt i, for i = 1..n; fee[0] is 0.
    n = len(fee) - 1
    big = 10**18
    cost = [[0, 0, 0]] + [[big, big, big] for _ in range(n)]
    for i in range(1, n + 1):
        cost[i] = [fee[i] + min(cost[i - d - 1][e] for e in range(3) if e != d) if i > d else big for d in range(3)]  # viz: halt
    return min(cost[n])


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(cheapest_yatra([0] + data[1:]))


main()
