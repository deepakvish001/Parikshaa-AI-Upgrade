import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind, V = A[1], A[2], A[3], A[4], A[5]
tunnels = []
rooms = []
if n > 1:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    if kind == "trap":
        # a short walk with a long stretch, and a longer walk with many rooms
        half = list(range(2, n))
        rng.shuffle(half)
        near_side, far_side = half[:1], half[1:]
        for a, b in zip([1] + near_side, near_side + [n]):
            tunnels.append((a, b, V))
        each = max(1, 2 * V // max(1, len(far_side) + 1) + rng.randint(0, 2))
        for a, b in zip([1] + far_side, far_side + [n]):
            tunnels.append((a, b, rng.randint(max(1, each - 1), each)))
        rooms = near_side[:1] + far_side
        while len(tunnels) < m:
            u, v = rng.sample(range(1, n + 1), 2)
            tunnels.append((u, v, rng.randint(V, 3 * V if V < 100 else V)))
    else:
        for i in range(m):
            if i < n - 1 and kind != "cut":
                u, v = order[i], order[i + 1]
            else:
                u, v = rng.sample(range(1, n + 1), 2)
            w = rng.randint(1, V)
            if kind == "line":
                w = rng.randint(max(1, V - 5), V)
                if i >= n - 1:
                    w = V
            tunnels.append((u, v, w))
        rooms = rng.sample(range(1, n + 1), min(k, n))
        if kind == "line":
            step = max(1, (n - 1) // max(1, k))
            rooms = order[step::step][:k]
    rooms = rooms[:min(k, n, 200)]
    rng.shuffle(tunnels)
# shortest walk, to set a limit that matters
near = [[] for _ in range(n + 1)]
for u, v, w in tunnels:
    near[u].append((v, w))
    near[v].append((u, w))
import heapq
dist = {1: 0}
heap = [(0, 1)]
while heap:
    d, x = heapq.heappop(heap)
    if d > dist[x]:
        continue
    for y, w in near[x]:
        if d + w < dist.get(y, 10**18):
            dist[y] = d + w
            heapq.heappush(heap, (d + w, y))
short = dist.get(n, V * 3)
mode = rng.randrange(8)
if mode == 0:
    T = short
elif mode == 1:
    T = max(0, short - 1)
elif mode < 6:
    T = short + rng.randint(0, short // 2 + 1)
else:
    T = short * 3
if kind in ("line", "trap") and mode != 1:
    T = short * 3 if mode > 3 else short + short // 3 + 1
if V > 100 and mode == 1:
    T = 10**13
if V <= 100:
    T = min(T, 80)
print(n, len(tunnels), min(T, 10**13))
print(len(rooms), *rooms)
for t in tunnels:
    print(*t)
