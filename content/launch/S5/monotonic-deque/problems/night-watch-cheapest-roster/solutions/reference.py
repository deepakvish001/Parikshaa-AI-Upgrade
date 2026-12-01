import sys
from collections import deque


def cheapest_roster(c, k):
    # Nights are 1..n. Night 0 and night n + 1 are pretend guards that cost nothing.
    # best[i] = the cheapest roster for nights 1..i that has a guard on night i and no k nights in a row
    # without a guard. The previous guard is on one of the nights i - k .. i - 1, so
    # best[i] = cost[i] + min(best[i - k .. i - 1]). dq keeps nights whose best rises from front to back.
    n = len(c)
    cost = [0] + c + [0]
    best = [0] * (n + 2)
    dq = deque([0])
    for i in range(1, n + 2):
        if dq[0] < i - k:
            dq.popleft()  # viz: drop
        best[i] = cost[i] + best[dq[0]]  # viz: pick
        while dq and best[dq[-1]] >= best[i]:
            dq.pop()
        dq.append(i)
    return best[n + 1]


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(v) for v in data[2:2 + n]]
    print(cheapest_roster(c, k))


main()
