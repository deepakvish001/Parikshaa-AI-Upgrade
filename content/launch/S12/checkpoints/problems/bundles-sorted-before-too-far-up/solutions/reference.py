import sys


def most_sorted(n, parent, a, c, k):
    # arrays are indexed 1..n. Return the number of letters sorted.
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    waiting = [[] for _ in range(n + 1)]
    total = 0
    for u in range(n, 0, -1):
        heap = waiting[u]
        if a[u]:
            heapq.heappush(heap, (-max(0, depth[u] - k[u]), a[u]))
        room = c[u]
        while heap and room:
            limit, count = heap[0]
            used = min(room, count)
            room -= used
            total += used
            if used == count:
                heapq.heappop(heap)
            else:
                heapq.heapreplace(heap, (limit, count - used))  # viz: part
        while heap and -heap[0][0] >= depth[u]:
            heapq.heappop(heap)  # viz: drop
        up = parent[u]
        if up:  # viz: merge
            big = waiting[up]
            if len(big) < len(heap):
                big, heap = heap, big
                waiting[up] = big
            for item in heap:
                heapq.heappush(big, item)
    return total


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    parent = [0] + [int(x) for x in d[1::4]]
    a = [0] + [int(x) for x in d[2::4]]
    c = [0] + [int(x) for x in d[3::4]]
    k = [0] + [int(x) for x in d[4::4]]
    print(most_sorted(n, parent, a, c, k))


import heapq

main()
