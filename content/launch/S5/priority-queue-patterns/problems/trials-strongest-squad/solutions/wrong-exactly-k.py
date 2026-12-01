import heapq
import sys

# WRONG: only scores a squad when it has exactly k players. A squad of fewer, very fit players
# can be stronger, and when n < k it never scores at all.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    ps = []
    for _ in range(n):
        ps.append((int(data[pos + 1]), int(data[pos])))
        pos += 2
    ps.sort(reverse=True)
    heap = []
    total = 0
    best = 0
    for f, r in ps:
        heapq.heappush(heap, r)
        total += r
        if len(heap) > k:
            total -= heapq.heappop(heap)
        if len(heap) == k:
            best = max(best, total * f)
    out.append(str(best))
print("\n".join(out))
