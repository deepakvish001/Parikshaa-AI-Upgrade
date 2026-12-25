import sys


def cheapest_feast(n, P, plates, cost):
    top = P + max(plates)
    INF = 10**9
    low = [INF] * (top + 1)
    low[0] = 0
    for i in range(n):
        p, c = plates[i], cost[i]
        for total in range(top, p - 1, -1):
            if low[total - p] + c < low[total]:
                low[total] = low[total - p] + c
        seen = min(low[P:])  # viz: pack
    money, got = INF, -1
    for total in range(P, top + 1):
        if low[total] < INF and low[total] <= money:
            money, got = low[total], total
    return (money, got) if got >= 0 else (-1, -1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, P = data[0], data[1]
    print(*cheapest_feast(n, P, data[2::2], data[3::2]))


main()
