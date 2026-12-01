import heapq
import sys

# Wrong: walks the grid of combos from the corner (0, 0). Every pop pushes both
# neighbours (i + 1, j) and (i, j + 1), but nothing remembers which cells are already in the
# heap. Cell (1, 1) is reached from (0, 1) and from (1, 0), so it is counted twice.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
a = sorted(int(x) for x in data[3:3 + n])
b = sorted(int(x) for x in data[3 + n:3 + n + m])
heap = [(a[0] + b[0], 0, 0)]
ans = -1
for taken in range(k):
    ans, i, j = heapq.heappop(heap)
    if i + 1 < n:
        heapq.heappush(heap, (a[i + 1] + b[j], i + 1, j))
    if j + 1 < m:
        heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))
print(ans)
