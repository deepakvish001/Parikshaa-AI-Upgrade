import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    if sum(c) - sum(a) < k:
        print(-1)
        return
    heap = [(a[i], c[i]) for i in range(n) if a[i] < c[i]]
    heapq.heapify(heap)
    total = 0
    for _ in range(k):
        length, space = heapq.heappop(heap)
        length += 1
        total += length
        if length < space:
            heapq.heappush(heap, (length, space))
    print(total)


main()
