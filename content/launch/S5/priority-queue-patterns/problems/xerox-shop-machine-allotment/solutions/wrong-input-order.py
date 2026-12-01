import heapq
import sys

# WRONG: serves the jobs in the order they are written in the input, not in the order they arrive.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    free = list(range(1, m + 1))
    busy = []
    done = [0] * (m + 1)
    wait = 0
    last = 0
    for j in range(n):
        s, d = int(data[pos]), int(data[pos + 1])
        pos += 2
        while busy and busy[0][0] <= s:
            heapq.heappush(free, heapq.heappop(busy)[1])
        if free:
            mid = heapq.heappop(free)
            start = s
        else:
            start, mid = heapq.heappop(busy)
        wait += start - s
        heapq.heappush(busy, (start + d, mid))
        done[mid] += 1
        last = max(last, start + d)
    best = 1
    for mid in range(2, m + 1):
        if done[mid] > done[best]:
            best = mid
    out.append(f"{wait} {last} {best}")
print("\n".join(out))
