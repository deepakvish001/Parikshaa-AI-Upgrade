import heapq
import sys

# Plainly correct, 1 step at a time: start from the binary form of n (the fewest packets).
# While there are fewer than k packets, take the largest packet; if it is 1 gram, no split is
# left and the answer is NO; otherwise cut it into 2 halves. Too many packets from the start
# (k below the number of set bits) is also NO. O(k log k), so only for small k.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    heap = [-(1 << j) for j in range(31) if (n >> j) & 1]
    heapq.heapify(heap)
    ok = len(heap) <= k
    while ok and len(heap) < k:
        big = -heapq.heappop(heap)
        if big == 1:
            ok = False
            break
        heapq.heappush(heap, -(big // 2))
        heapq.heappush(heap, -(big // 2))
    if not ok:
        out.append("NO")
        continue
    counts = {}
    for v in heap:
        counts[-v] = counts.get(-v, 0) + 1
    out.append("YES")
    out.append(str(len(counts)))
    for s in sorted(counts):
        out.append(f"{s} {counts[s]}")
print("\n".join(out))
