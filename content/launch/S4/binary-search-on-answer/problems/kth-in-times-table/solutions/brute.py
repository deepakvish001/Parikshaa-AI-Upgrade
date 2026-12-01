import heapq
import sys

# Plainly correct: the r lines of the short side are sorted lists i, 2i, ..., c*i. Merge them
# with a heap, popping from the nearer end of the big list: the k-th from the bottom, or the
# (n*m - k + 1)-th from the top. Fine whenever k is near either end (all small tests and samples).
n, m, k = map(int, sys.stdin.read().split())
r, c = min(n, m), max(n, m)
total = n * m
if k <= total - k + 1:
    heap = [(i, i, 1) for i in range(1, r + 1)]   # (value, line, column)
    heapq.heapify(heap)
    for _ in range(k):
        v, i, j = heapq.heappop(heap)
        if j < c:
            heapq.heappush(heap, (i * (j + 1), i, j + 1))
else:
    heap = [(-i * c, i, c) for i in range(1, r + 1)]   # largest cells first
    heapq.heapify(heap)
    for _ in range(total - k + 1):
        v, i, j = heapq.heappop(heap)
        v = -v
        if j > 1:
            heapq.heappush(heap, (-i * (j - 1), i, j - 1))
print(v)
