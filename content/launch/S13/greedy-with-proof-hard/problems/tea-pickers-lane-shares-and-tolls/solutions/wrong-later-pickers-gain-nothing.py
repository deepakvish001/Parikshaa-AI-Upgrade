import sys
import heapq


def best_harvest(n, m, parent, toll, shares):
    # Arrays are 1-based (places 0 and 1 are not used); shares[v] is the list c_1..c_t. Return m numbers.
    heaps = [None] * (n + 1)   # negated gains, without the shift
    shift = [0] * (n + 1)      # to be added to every gain of the heap
    forever = [None] * (n + 1)  # the gain of every later picker
    for v in range(n, 1, -1):
        if heaps[v] is None:
            heaps[v] = []
            forever[v] = 0
        heap, more, last = heaps[v], shift[v], forever[v]
        gains = []
        for share in shares[v]:
            if heap and more - heap[0] > last:
                gains.append(more - heapq.heappop(heap) + share)
            else:
                gains.append((last if heap else 0) + share)
        for gain in gains:
            heapq.heappush(heap, more - gain)
        more -= toll[v]
        last -= toll[v]
        up = parent[v]  # viz: join
        if heaps[up] is None:
            heaps[up], shift[up], forever[up] = heap, more, last
        else:
            large, small = heaps[up], heap
            large_more, small_more = shift[up], more
            if len(large) < len(small):
                large, small = small, large
                large_more, small_more = small_more, large_more
            for x in small:
                heapq.heappush(large, x - small_more + large_more)
            heaps[up], shift[up], forever[up] = large, large_more, max(forever[up], last)
    answers = []
    total = 0
    heap, more, last = heaps[1], shift[1], forever[1]
    for _ in range(m):
        if heap and more - heap[0] > last:
            total += more - heapq.heappop(heap)
        else:
            total += last
        answers.append(total)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    parent, toll, shares = [0, 0], [0, 0], [[], []]
    at = 2
    for _ in range(n - 1):
        parent.append(data[at])
        toll.append(data[at + 1])
        t = data[at + 2]
        shares.append(data[at + 3:at + 3 + t])
        at += 3 + t
    print(*best_harvest(n, m, parent, toll, shares))


main()
