import sys
import heapq


def cheapest_with_card(n, k, highways):
    # highways: list of (u, v, toll). Return the least money from city 1 to city n, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in highways:
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist = [-1] * ((n + 1) * k)
    dist[k] = 0
    heap = [(0, k)]
    while heap:
        d, state = heapq.heappop(heap)
        if d > dist[state]:
            continue
        u, c = divmod(state, k)
        step = (c + 1) % k
        for v, w in graph[u]:
            nd = d if c == k - 1 else d + w
            into = v * k + step
            if dist[into] == -1 or nd < dist[into]:
                dist[into] = nd  # viz: move
                heapq.heappush(heap, (nd, into))
    reached = [x for x in dist[n * k:] if x >= 0]
    return min(reached) if reached else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    highways = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    print(cheapest_with_card(n, k, highways))


main()
