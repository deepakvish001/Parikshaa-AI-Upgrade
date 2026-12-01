import heapq
import sys

# Wrong: always presses the k lightest lumps (or all that are left), with no empty lumps added.
# When (n - 1) is not a multiple of k - 1, the LAST press is the small one: the light lumps
# fill full presses early and are pressed again and again, while the empty slots that should
# have gone into the FIRST press are wasted at the end.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
heap = [int(x) for x in data[2:2 + n]]
heapq.heapify(heap)
total = 0
while len(heap) > 1:
    press = 0
    for _ in range(min(k, len(heap))):
        press += heapq.heappop(heap)
    total += press
    heapq.heappush(heap, press)
print(total)
