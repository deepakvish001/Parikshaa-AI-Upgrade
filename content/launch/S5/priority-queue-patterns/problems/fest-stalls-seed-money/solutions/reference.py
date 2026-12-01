import heapq
import sys


def best_money(c, p, k, w):
    n = len(c)
    # Stalls in order of the money they need, so they unlock one by one as the money grows.
    order = sorted(range(n), key=lambda x: c[x])
    heap = []  # profits of unlocked stalls, as a max-heap (stored negative)
    ptr = 0
    for r in range(k):
        # Every stall that needs at most w rupees can be started now.
        while ptr < n and c[order[ptr]] <= w:
            i = order[ptr]
            heapq.heappush(heap, -p[i])  # viz: unlock
            ptr += 1
        if not heap:
            break  # nothing can be started, now or later
        gain = -heapq.heappop(heap)
        w += gain  # viz: run
    return w


def main():
    data = sys.stdin.buffer.read().split()
    n, k, w = int(data[0]), int(data[1]), int(data[2])
    c = [int(x) for x in data[3:3 + n]]
    p = [int(x) for x in data[3 + n:3 + 2 * n]]
    print(best_money(c, p, k, w))


main()
