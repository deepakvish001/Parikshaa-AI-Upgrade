import sys


def cheapest_kit(k, price, covers):
    INF = 10**9
    dp = [INF] * (1 << k)
    dp[0] = 0
    packs = list(zip(covers, price))
    for mask in range(1 << k):
        base = dp[mask]
        if base == INF:
            continue
        for i, (kinds, cost) in enumerate(packs):
            if not kinds & ~mask:
                continue
            nxt = mask | kinds  # viz: add
            if base + cost < dp[nxt]:
                dp[nxt] = base + cost
    return dp[-1] if dp[-1] < INF else -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, m = d[0], d[1]
    at = 2
    price, covers = [], []
    for _ in range(m):
        p, c = d[at], d[at + 1]
        mask = 0
        for x in d[at + 2:at + 2 + c]:
            mask |= 1 << (x - 1)
        price.append(p)
        covers.append(mask)
        at += 2 + c
    print(cheapest_kit(k, price, covers))


main()
