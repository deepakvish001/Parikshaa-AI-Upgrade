import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + 2 * n:2]
    w = data[2:2 + 2 * n:2]
    gaps = data[1 + 2 * n:]
    spread = sum(gaps[1::2])
    low = min(a) - spread
    high = max(a) + spread
    cost = [w[0] * abs(x - a[0]) for x in range(low, high + 1)]
    for i in range(1, n):
        l, r = gaps[2 * i - 2], gaps[2 * i - 1]
        fresh = []
        for x in range(len(cost)):
            best = 10**30
            for g in range(l, r + 1):
                if 0 <= x - g and cost[x - g] < best:
                    best = cost[x - g]
            fresh.append(best + w[i] * abs(x + low - a[i]))
        cost = fresh
    print(min(cost))


main()
