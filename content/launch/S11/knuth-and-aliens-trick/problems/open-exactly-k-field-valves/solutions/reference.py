import sys


def best_flow(n, k, c, p, w):
    # c, p, w are indexed from 1; p[i] and w[i] are for i = 2..n. Return the best gain or -1.
    def solve(fee, unit):
        total = [0] * (n + 1)
        gains = [[] for _ in range(n + 1)]
        for v in range(n, 0, -1):
            mine = gains[v]
            limit = c[v]
            base = total[v]
            if len(mine) >= limit:
                mine.sort(reverse=True)
                short = base + sum(mine[: limit - 1])
                full = short + mine[limit - 1]
            else:
                full = short = base + sum(mine)
            if v == 1:
                return full
            up = p[v]
            total[up] += full
            gain = short + (1 if unit else w[v]) - fee - full
            if gain > 0:
                gains[up].append(gain)

    if k > solve(0, True):
        return -1
    low, high = -(n * 10000 + 1), 10001
    while low < high:
        mid = (low + high) // 2
        count = solve(mid, False) - solve(mid + 1, False)  # viz: fee
        if count <= k:
            high = mid
        else:
            low = mid + 1
    return solve(low, False) + low * k


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    c = [0] + [int(v) for v in data[2 : 2 + n]]
    p = [0, 0] + [int(v) for v in data[2 + n :: 2]]
    w = [0, 0] + [int(v) for v in data[3 + n :: 2]]
    print(best_flow(n, k, c, p, w))


main()
