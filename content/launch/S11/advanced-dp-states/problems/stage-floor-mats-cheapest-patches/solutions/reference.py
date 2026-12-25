import sys


def cheapest_cover(h, w, cost):
    # cost[i][j] is the patch price, -1 is a pillar. Return the smallest total.
    big = 10**9
    best = [big] * (1 << h)
    best[0] = 0
    for j in range(w):
        for i in range(h):
            bit = 1 << i
            price = cost[i][j]
            right = j + 1 < w and cost[i][j + 1] >= 0
            down = i + 1 < h and cost[i + 1][j] >= 0
            nxt = [big] * (1 << h)
            for mask, v in enumerate(best):
                if v == big:
                    continue
                if mask & bit:
                    if v < nxt[mask ^ bit]:
                        nxt[mask ^ bit] = v
                    continue
                if price < 0:
                    if v < nxt[mask]:
                        nxt[mask] = v
                    continue
                if v + price < nxt[mask]:
                    nxt[mask] = v + price
                if right and v < nxt[mask | bit]:
                    nxt[mask | bit] = v
                if down and not mask & (bit << 1) and v < nxt[mask | (bit << 1)]:
                    nxt[mask | (bit << 1)] = v
            best = nxt  # viz: cell
    return best[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w = data[0], data[1]
    cost = [data[2 + i * w:2 + (i + 1) * w] for i in range(h)]
    print(cheapest_cover(h, w, cost))


main()
