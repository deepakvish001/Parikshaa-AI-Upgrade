import sys


import heapq


def worst_delay(p, t, d):
    # Lists are indexed from 0; p[i] is the crate number (from 1) on top of crate i, or 0.
    # Return the smallest possible largest delay.
    n = len(t)
    due = d[:]
    for i in range(n - 1, -1, -1):
        if p[i]:
            due[p[i] - 1] = min(due[p[i] - 1], due[i] - t[i])  # viz: pull
    time, worst = 0, 0
    under = [[] for _ in range(n + 1)]
    for i in range(n):
        under[p[i]].append(i)
    open_now = [(d[i], i) for i in under[0]]
    heapq.heapify(open_now)
    while open_now:
        key, i = heapq.heappop(open_now)
        time += t[i]
        worst = max(worst, time - d[i])
        for j in under[i + 1]:
            heapq.heappush(open_now, (d[j], j))
    return worst


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(worst_delay(v[1::3], v[2::3], v[3::3]))


main()
