import heapq
import sys

# Wrong: keeps the BIGGER half one larger, so for an even count it announces the upper middle
# score (the (m/2 + 1)-th smallest) instead of the lower one.
data = sys.stdin.buffer.read().split()
n = int(data[0])
low, high = [], []
total = 0
for x in map(int, data[1:1 + n]):
    if not high or x >= high[0]:
        heapq.heappush(high, x)
    else:
        heapq.heappush(low, -x)
    if len(high) > len(low) + 1:
        heapq.heappush(low, -heapq.heappop(high))
    elif len(low) > len(high):
        heapq.heappush(high, -heapq.heappop(low))
    total += high[0]
print(total)
