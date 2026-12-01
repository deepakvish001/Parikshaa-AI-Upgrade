import sys
import heapq

# Bug: keeps a roof while its end is >= x, as if the roof still covered its end position. The drop at
# the right edge of a roof then appears one event too late, or not at all.
data = sys.stdin.buffer.read().split()
n = int(data[0])
tents = sorted((int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n))
xs = sorted(set([t[0] for t in tents] + [t[1] for t in tents]))
heap, out, k, prev = [], [], 0, 0
for x in xs:
    while k < n and tents[k][0] <= x:
        l, r, h = tents[k]
        heapq.heappush(heap, (-h, r))
        k += 1
    while heap and heap[0][1] < x:
        heapq.heappop(heap)
    cur = -heap[0][0] if heap else 0
    if cur != prev:
        out.append((x, cur))
        prev = cur
print(len(out))
for x, h in out:
    print(x, h)
