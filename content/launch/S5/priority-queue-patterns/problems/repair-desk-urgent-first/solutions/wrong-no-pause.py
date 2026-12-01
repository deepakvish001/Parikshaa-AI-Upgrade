import heapq
import sys

# WRONG: never pauses. Once a repair starts it runs to the end, even if a more urgent phone arrives.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    arrive, need, urg = [0] * n, [0] * n, [0] * n
    for j in range(n):
        arrive[j], need[j], urg[j] = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
    order = sorted(range(n), key=lambda j: (arrive[j], j))
    heap = []
    done = []
    wait = 0
    now = 0
    nxt = 0
    while len(done) < n:
        if not heap:
            now = max(now, arrive[order[nxt]])
        while nxt < n and arrive[order[nxt]] <= now:
            j = order[nxt]
            heapq.heappush(heap, (-urg[j], arrive[j], j))
            nxt += 1
        j = heapq.heappop(heap)[2]
        now += need[j]
        done.append(j + 1)
        wait += now - arrive[j] - need[j]
    out.append(" ".join(map(str, done)))
    out.append(f"{wait} 0")
print("\n".join(out))
