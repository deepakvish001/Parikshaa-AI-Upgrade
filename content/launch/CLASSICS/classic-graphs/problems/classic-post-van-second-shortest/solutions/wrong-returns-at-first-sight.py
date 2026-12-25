import sys
import heapq


def second_route(n, roads):
    # roads holds (u, v, w) for every two-way road. Return the second best length, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    far = 1 << 62
    first = [far] * (n + 1)
    second = [far] * (n + 1)
    first[1] = 0
    heap = [(0, 1)]
    while heap:
        length, office = heapq.heappop(heap)
        if length > second[office]:
            continue
        for nxt, w in graph[office]:
            total = length + w
            if total < first[nxt]:
                second[nxt] = first[nxt]
                first[nxt] = total  # viz: best
                heapq.heappush(heap, (total, nxt))
            elif first[nxt] < total < second[nxt]:
                second[nxt] = total
                if nxt == n:
                    return total
                heapq.heappush(heap, (total, nxt))
    return second[n] if second[n] < far else -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * m, 3)]
    print(second_route(n, roads))


main()
