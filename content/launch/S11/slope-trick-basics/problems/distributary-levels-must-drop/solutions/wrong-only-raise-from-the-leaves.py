import sys
import heapq


def branch_cost(a, p, d):
    # Return the smallest total work so that every reach is at least d below its feeder.
    level = list(a)
    cost = 0
    for i in range(len(a) - 1, -1, -1):
        cost += level[i] - a[i]
        if i:
            level[p[i] - 1] = max(level[p[i] - 1], level[i] + d[i])
    return cost
    n = len(a)
    heaps = [[] for _ in range(n)]
    shift = [0] * n
    total = 0
    for i in range(n - 1, -1, -1):
        heap = heaps[i]
        own = a[i] - shift[i]
        heapq.heappush(heap, -own)
        heapq.heappush(heap, -own)
        top = -heapq.heappop(heap)  # viz: pop
        total += top - own
        shift[i] += d[i]
        if i:
            f = p[i] - 1
            if len(heaps[f]) < len(heap):
                heaps[f], heaps[i] = heap, heaps[f]
                shift[f], shift[i] = shift[i], shift[f]
            move = shift[i] - shift[f]
            for value in heaps[i]:
                heapq.heappush(heaps[f], value - move)  # viz: merge
            heaps[i] = None
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    p = [0] + data[n + 1::2]
    d = [0] + data[n + 2::2]
    print(branch_cost(a, p, d))


main()
