import heapq
import sys

# Plainly correct: simulate the kitchen. A heap holds the minute each machine finishes its next
# batch; take the earliest finish P times. The minute of the P-th batch is the answer.
data = sys.stdin.read().split()
n, P = int(data[0]), int(data[1])
t = [int(x) for x in data[2:2 + n]]
heap = [(t[i], i) for i in range(n)]
heapq.heapify(heap)
when = 0
for _ in range(P):
    when, i = heapq.heappop(heap)
    heapq.heappush(heap, (when + t[i], i))
print(when)
