import heapq
import sys


def best_gap(fort, s):
    # fort is a list of strings. Return the largest gap of a walk of at most s steps, or -1.
    r, c = len(fort), len(fort[0])
    grid = "".join(fort)
    n = r * c
    near = []
    for u in range(n):
        i, j = divmod(u, c)
        near.append([v for v, ok in ((u - c, i > 0), (u + c, i < r - 1), (u - 1, j > 0), (u + 1, j < c - 1)) if ok])
    gap = [-1] * n
    queue = [u for u in range(n) if grid[u] == "G"]
    for u in queue:
        gap[u] = 0
    for u in queue:
        for v in near[u]:
            if gap[v] < 0:
                gap[v] = gap[u] + 1  # viz: spread
                queue.append(v)

    seen = set()
    heap = [(-gap[0], 0, 0)]
    while heap:
        low, d, u = heapq.heappop(heap)
        if u in seen:
            continue
        seen.add(u)
        if u == n - 1:
            return -low
        if d < s:
            for v in near[u]:
                if v not in seen and grid[v] != "#":
                    heapq.heappush(heap, (max(low, -gap[v]), d + 1, v))
    return -1


def main():
    data = sys.stdin.read().split()
    r, s = int(data[0]), int(data[2])
    print(best_gap(data[3:3 + r], s))


main()
