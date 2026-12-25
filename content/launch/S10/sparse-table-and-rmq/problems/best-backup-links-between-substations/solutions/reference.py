import sys
from heapq import heapify, heappop, heappush


def best_links(a, d, c, k):
    # Return the largest total worth of exactly k different links.
    n = len(a)
    tail = [a[j] - c * j for j in range(n)]
    table = [list(range(n))]
    half = 1
    while 2 * half <= n:
        prev = table[-1]
        table.append([x if tail[x] >= tail[y] else y for x, y in zip(prev, prev[half:])])
        half *= 2

    def entry(i, lo, hi):
        level = (hi - lo + 1).bit_length() - 1
        x, y = table[level][lo], table[level][hi - (1 << level) + 1]
        m = x if tail[x] >= tail[y] else y
        return (-(a[i] + c * i + tail[m]), i, lo, hi, m)

    heap = []
    for i in range(n - 1):
        heap.append(entry(i, i + 1, min(n - 1, i + d)))  # viz: start
    heapify(heap)
    total = 0
    for _ in range(k):
        value, i, lo, hi, m = heappop(heap)
        total -= value  # viz: take
        if lo < m:
            heappush(heap, entry(i, lo, m - 1))
        if m < hi:
            heappush(heap, entry(i, m + 1, hi))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, c, k = data[0], data[1], data[2], data[3]
    print(best_links(data[4:4 + n], d, c, k))


main()
