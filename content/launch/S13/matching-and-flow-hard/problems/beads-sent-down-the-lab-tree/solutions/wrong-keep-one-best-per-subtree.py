import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    boss = [0, 0] + data[1:n]
    make, need, lane = data[n:2 * n], data[2 * n:3 * n], data[3 * n:4 * n]
    cost = [0] * (n + 1)
    away = [0] * (n + 1)
    for v in range(n, 0, -1):
        first = (cost[v] + need[v - 1] + lane[v - 1] * away[v], away[v])
        second = (cost[v] + make[v - 1], away[v] + 1)
        cost[v], away[v] = min(first, second)
        if v > 1:
            cost[boss[v]] += cost[v]
            away[boss[v]] += away[v]
    print(cost[1])


main()
