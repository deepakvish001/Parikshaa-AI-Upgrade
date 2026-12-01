import heapq
import sys

# Wrong: checks first whether a good row is possible with max > total // 2. For an odd total
# the most common kind may take (total + 1) // 2 spots (1 2 1 2 1), so this says -1 too often.
data = sys.stdin.buffer.read().split()
n = int(data[0])
c = [int(x) for x in data[1:1 + n]]
if max(c) > sum(c) // 2:
    print(-1)
    sys.exit()
heap = [(-c[k], k) for k in range(n)]
heapq.heapify(heap)
row = []
prev = -1
while heap:
    negleft, k = heapq.heappop(heap)
    if k == prev:
        second = heapq.heappop(heap)
        heapq.heappush(heap, (negleft, k))
        negleft, k = second
    row.append(k + 1)
    if negleft + 1 < 0:
        heapq.heappush(heap, (negleft + 1, k))
    prev = k
print(" ".join(map(str, row)))
