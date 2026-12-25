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
        good = [(-1, 0)] * (n + 1)
        good[1] = (0, 0)
        for u, v, view in tight:
            step = 1 if view >= scores[mid] else 0
            good[v] = max(good[v], (good[u][0] + step, good[u][1] + 1))
        if 2 * good[n][0] >= good[n][1]:  # viz: guess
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
