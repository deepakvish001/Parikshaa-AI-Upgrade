import sys


def best_round(cap, start, need, food):
    # need[i] and food[i] belong to village i (0-based). Return (parcels, stamina).
    n = len(need)
    best = [-1] * (1 << n)
    best[0] = start
    count, left = 0, start
    jobs = [(1 << i, need[i], food[i] - need[i]) for i in range(n)]
    for mask in range(1 << n):
        now = best[mask]
        if now < 0:
            continue
        done = bin(mask).count("1")
        if done > count or (done == count and now > left):
            count, left = done, now
        for bit, ask, gain in jobs:
            if not mask & bit and now >= ask:
                after = min(cap, now + gain)  # viz: go
                if after > best[mask | bit]:
                    best[mask | bit] = after
    return count, left


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap, start = data[:3]
    need = data[3::2]
    food = data[4::2]
    print(*best_round(cap, start, need, food))


main()
