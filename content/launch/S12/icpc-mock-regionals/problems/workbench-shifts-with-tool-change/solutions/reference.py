import sys


def fewest_workers(n, C, s, t, tool, rules):
    # rules are pairs (x, y) with tasks numbered from 1
    need = [0] * n
    for x, y in rules:
        need[y - 1] |= 1 << (x - 1)
    full = (1 << n) - 1
    big = 10**9
    # a state is workers * 10000 + time used by the last worker
    dp = [big] * ((full + 1) * 4)
    for j in range(n):
        if need[j] == 0:
            dp[(1 << j) * 4 + tool[j] - 1] = 10000 + t[j]
    tasks = [(1 << j, need[j], t[j], tool[j] - 1) for j in range(n)]
    for mask in range(1, full):
        states = dp[mask * 4:mask * 4 + 4]  # viz: mask
        live = [(k, v // 10000, v % 10000) for k, v in enumerate(states) if v < big]
        if not live:
            continue
        for bit, before, time, kind in tasks:
            if mask & bit or before & mask != before:
                continue
            best = big
            for k, workers, used in live:
                total = used + time + (s if k != kind else 0)
                value = workers * 10000 + total if total <= C else (workers + 1) * 10000 + time
                if value < best:
                    best = value
            at = (mask | bit) * 4 + kind
            if best < dp[at]:
                dp[at] = best
    return min(dp[full * 4:full * 4 + 4]) // 10000


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, C, s = data[:4]
    t = data[4:4 + n]
    tool = data[4 + n:4 + 2 * n]
    body = data[4 + 2 * n:]
    print(fewest_workers(n, C, s, t, tool, list(zip(body[0::2], body[1::2]))))


main()
