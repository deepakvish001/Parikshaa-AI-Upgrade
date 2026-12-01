import heapq
import sys

# Wrong: trusts every entry it pops from the heap. After a join, old entries for pairs that
# no longer exist (a heap that is gone, or a weight that has grown) are still in the heap, and
# this code joins them anyway with their old, too small sums.
data = sys.stdin.buffer.read().split()
n = int(data[0])
val = [int(x) for x in data[1:1 + n]]
prv = [i - 1 for i in range(n)]
nxt = [i + 1 if i + 1 < n else -1 for i in range(n)]
heap = [(val[i] + val[i + 1], i, i + 1) for i in range(n - 1)]
heapq.heapify(heap)
total = 0
for _ in range(n - 1):
    s, l, r = heapq.heappop(heap)
    val[l] = s
    nxt[l] = nxt[r]
    if nxt[r] != -1:
        prv[nxt[r]] = l
    total += s
    if prv[l] != -1:
        heapq.heappush(heap, (val[prv[l]] + s, prv[l], l))
    if nxt[l] != -1:
        heapq.heappush(heap, (s + val[nxt[l]], l, nxt[l]))
print(total)
