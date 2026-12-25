import sys
import heapq


def shortest(graph, source):
    dist = [-1] * len(graph)
    dist[source] = 0
    heap = [(0, source)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            nd = d + w
            if dist[v] == -1 or nd < dist[v]:
                dist[v] = nd  # viz: relax
                heapq.heappush(heap, (nd, v))
    return dist


def cashback_trip(n, highways, lanes):
    # highways: (u, v, toll), lanes: (a, b, c). Return the least net cost, or None.
    graph = [[] for _ in range(n + 1)]
    back = [[] for _ in range(n + 1)]
    for u, v, w in highways:
        graph[u].append((v, w))
        back[v].append((u, w))
    start = shortest(graph, 1)
    end = shortest(back, n)
    best = start[n] if start[n] >= 0 else None
    for a, b, c in lanes:
        if start[a] >= 0 and end[b] >= 0:
            cost = start[a] - c + end[b]
            if best is None or cost < best:
                best = cost
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    triples = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m + q)]
    answer = cashback_trip(n, triples[:m], triples[m:])
    print("IMPOSSIBLE" if answer is None else answer)


main()
