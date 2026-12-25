import sys
import heapq


def nearest_post(n, posts, roads):
    # roads holds (u, v, w). Return one value for each post, in order.
    adj = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    far = [float("inf")] * (n + 1)
    owner = [-1] * (n + 1)
    heap = []
    for i, s in enumerate(posts):
        far[s] = 0
        owner[s] = i
        heap.append((0, s))
    heapq.heapify(heap)
    while heap:
        d, u = heapq.heappop(heap)
        if d != far[u]:
            continue
        for v, w in adj[u]:
            if d + w < far[v]:
                far[v] = d + w
                owner[v] = owner[u]
                heapq.heappush(heap, (d + w, v))
    best = [float("inf")] * len(posts)
    for u, v, w in roads:
        a, b = owner[u], owner[v]
        if a != b and a >= 0 and b >= 0:
            through = far[u] + w + far[v]
            best[a] = best[a] if best[a] < float("inf") else through
            best[b] = best[b] if best[b] < float("inf") else through
    return [-1 if x == float("inf") else x for x in best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    posts = data[3:3 + k]
    roads = [tuple(data[3 + k + 3 * i:6 + k + 3 * i]) for i in range(m)]
    print(*nearest_post(n, posts, roads))


main()
