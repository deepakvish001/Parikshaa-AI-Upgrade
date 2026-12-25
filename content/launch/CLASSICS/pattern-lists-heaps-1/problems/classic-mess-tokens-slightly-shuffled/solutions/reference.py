import sys
import heapq


def sort_nearly(n, k, tokens):
    # Every token is at most k places from its sorted place. Return the sorted list.
    heap = []
    res = []
    for x in tokens:
        heapq.heappush(heap, x)  # viz: add
        if len(heap) > k:
            res.append(heapq.heappop(heap))  # viz: take
    while heap:
        res.append(heapq.heappop(heap))
    return res


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    tokens = [int(x) for x in data[2:n + 2]]
    print(*sort_nearly(n, k, tokens))


main()
