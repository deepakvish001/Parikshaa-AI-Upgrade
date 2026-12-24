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


def critical_highways(n, highways):
    # highways: list of (u, v, toll). Return the numbers (from 1) whose closure raises the toll.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in highways:
        graph[u].append((v, w))
        graph[v].append((u, w))
    first = shortest(graph, 1)
    last = shortest(graph, n)
    goal = first[n]
    if goal < 0:
        return []
    stretches = []
    for i, (u, v, w) in enumerate(highways):
        for a, b in ((u, v), (v, u)):
            if first[a] >= 0 and first[a] + w + last[b] == goal:
                stretches.append((first[a], first[a] + w, i + 1))
    stretches.sort()
    found = []
    covered = 0
    for j, (start, end, number) in enumerate(stretches):
        if (j == 0 or stretches[j - 1][0] != start) and (j + 1 == len(stretches) or stretches[j + 1][0] != start):
            found.append(number)  # viz: alone
        covered = max(covered, end)
    return sorted(found)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    highways = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    found = critical_highways(n, highways)
    print(len(found))
    if found:
        print(*found)


main()
