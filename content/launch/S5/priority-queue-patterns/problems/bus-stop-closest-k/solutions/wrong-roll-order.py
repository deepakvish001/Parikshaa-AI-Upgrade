import heapq
import sys

# Wrong: picks the right k students, but prints them in roll-number order
# instead of closest first.
data = sys.stdin.buffer.read().split()
n, k, T = int(data[0]), int(data[1]), int(data[2])
heap = []
for i in range(n):
    heapq.heappush(heap, (-abs(int(data[3 + i]) - T), -(i + 1)))
    if len(heap) > k:
        heapq.heappop(heap)
print(" ".join(str(r) for r in sorted(-nr for nd, nr in heap)))
