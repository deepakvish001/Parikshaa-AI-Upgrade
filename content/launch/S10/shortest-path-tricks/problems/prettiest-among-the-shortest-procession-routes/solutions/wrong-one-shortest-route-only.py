import sys
import heapq


def best_view(n, roads):
    # roads holds (u, v, len, view). Return the largest score, or -1.
    adj = [[] for _ in range(n + 1)]
    for u, v, length, view in roads:
        adj[u].append((v, length, view))
        adj[v].append((u, length, view))
    far = [float("inf")] * (n + 1)
    far[1] = 0
    heap = [(0, 1)]
    order = []
    while heap:
        d, u = heapq.heappop(heap)
        if d != far[u]:
            continue
        order.append(u)
        for v, length, _ in adj[u]:
            if d + length < far[v]:
                far[v] = d + length
                heapq.heappush(heap, (far[v], v))
    if far[n] == float("inf"):
        return -1
    tight = [(u, v, view) for u in order for v, length, view in adj[u] if far[u] + length == far[v]]
    scores = sorted({view for _, _, view in tight})

    low, high = 0, len(scores) - 1
    while low < high:
        mid = (low + high + 1) // 2
        total = [-n] * (n + 1)
        total[1] = 0
        first = {}
        for u, v, view in tight:
            first.setdefault(v, (u, view))
        for u, v, view in tight:
            if first[v] != (u, view):
                continue
            step = 1 if view >= scores[mid] else -1
            total[v] = max(total[v], total[u] + step)
        if total[n] >= 0:  # viz: guess
            low = mid
        else:
            high = mid - 1
    return scores[low]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    print(best_view(n, roads))


main()
