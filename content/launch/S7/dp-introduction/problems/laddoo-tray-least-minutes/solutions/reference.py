import sys


def least_minutes(n, a, b, c):
    cost = [0] * (n + 1)
    for x in range(2, n + 1):
        best = cost[x - 1] + a
        if x % 2 == 0 and cost[x // 2] + b < best:
            best = cost[x // 2] + b
        if x % 3 == 0 and cost[x // 3] + c < best:
            best = cost[x // 3] + c
        cost[x] = best  # viz: count
    return cost[n]


def main():
    print(least_minutes(*map(int, sys.stdin.read().split())))


main()
