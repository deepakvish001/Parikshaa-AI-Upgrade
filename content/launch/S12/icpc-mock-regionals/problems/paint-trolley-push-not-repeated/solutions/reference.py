import sys
import heapq


def best_lead(n, k, a):
    # a[1..n] are the points, a[0] is unused. Return the first mover's lead.
    best = [0] * (n + 2)
    second = [0] * (n + 2)
    special = [[] for _ in range(n + 1)]
    heap = []
    for i in range(n, 0, -1):
        late = i < n and second[i + 1] > best[i + 1]
        if i < n and not late:
            heapq.heappush(heap, (best[i + 1] - a[i + 1], i + 1))
        while heap and heap[0][1] > i + k:
            heapq.heappop(heap)
        offers = []
        if heap:
            top = heapq.heappop(heap)
            offers.append((-top[0], top[1]))
            while heap and heap[0][1] > i + k:
                heapq.heappop(heap)
            if heap:
                offers.append((-heap[0][0], heap[0][1]))
            heapq.heappush(heap, top)
        for j in special[i]:
            offers.append((a[j] - second[j], j))
        if late:
            heapq.heappush(heap, (best[i + 1] - a[i + 1], i + 1))
        first = other = None
        source = 0
        for value, j in offers:
            if first is None or value > first:
                if j != source:
                    other = first
                first, source = value, j
            elif j != source and (other is None or value > other):
                other = value
        if first is None:
            continue
        best[i] = first  # viz: back
        second[i] = 0 if other is None else other
        before = 2 * i - source
        if before >= 1:
            special[before].append(i)
    return best[1]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:]]
    print(best_lead(n, k, a))


main()
