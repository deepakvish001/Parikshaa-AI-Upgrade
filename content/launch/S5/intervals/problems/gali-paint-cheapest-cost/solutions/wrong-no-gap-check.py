import heapq
import sys

# Wrong: when no offer covers metre x it jumps to the next offer's start and goes on, as if the
# unpainted metres were free. It should print -1, because the whole lane must be painted.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    length, n = int(data[pos]), int(data[pos + 1])
    pos += 2
    offers = []
    for _ in range(n):
        offers.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    offers.sort()
    heap = []
    i = 0
    x = 0
    total = 0
    while x < length:
        while i < n and offers[i][0] <= x:
            heapq.heappush(heap, (offers[i][2], offers[i][1]))
            i += 1
        while heap and heap[0][1] <= x:
            heapq.heappop(heap)
        if not heap:
            if i == n:
                break
            x = offers[i][0]
            continue
        c, r = heap[0]
        nxt = min(r, offers[i][0] if i < n else length, length)
        total += c * (nxt - x)
        x = nxt
    out.append(str(total))
print("\n".join(out))
