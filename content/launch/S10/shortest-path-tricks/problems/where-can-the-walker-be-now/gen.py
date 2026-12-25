import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
small = n <= 60
W = 4 if small else 10**9
tracks = []
order = [1] + rng.sample(range(2, n), n - 2) + [n]
if kind == "ladder":
    # many shortest routes: layers of equal length
    width = max(1, int(A[5]))
    w = 10**9 if not small else 2
    mids = list(range(2, n))
    layers = [[1]] + [mids[i:i + width] for i in range(0, len(mids), width)] + [[n]]
    for a, b in zip(layers, layers[1:]):
        for v in b:
            tracks.append((rng.choice(a), v, w))
        for u in a:
            tracks.append((u, rng.choice(b), w))
    while len(tracks) < m:
        i = rng.randrange(len(layers) - 1)
        tracks.append((rng.choice(layers[i]), rng.choice(layers[i + 1]), w))
    tracks = tracks[:m]
elif kind == "bundle":
    # many tracks between two villages
    for i in range(m):
        if i < n - 1:
            tracks.append((order[i], order[i + 1], 10**9 if not small else 3))
        else:
            j = rng.randrange(n - 1) if small else rng.randrange(min(n - 1, 3))
            tracks.append((order[j], order[j + 1], 10**9 if not small else 3))
else:
    for i in range(m):
        if i < n - 1 and kind != "cut":
            u, v = order[i], order[i + 1]
        else:
            u, v = rng.sample(range(1, n + 1), 2)
        if kind == "cut" and (u == n or v == n):
            u, v = rng.sample(range(1, n), 2) if n > 2 else (u, v)
        tracks.append((u, v, rng.randint(1, W)))
rng.shuffle(tracks)
tracks = [(v, u, w) if rng.random() < 0.5 else (u, v, w) for u, v, w in tracks]
# distances from village 1, to aim the values at real places
near = [[] for _ in range(n + 1)]
for u, v, w in tracks:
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
total = dist.get(n, 3 * W)
marks = list(dist.values())
asked = []
for i in range(q):
    r = rng.random()
    if r < 0.4:
        x = rng.choice(marks)
    elif r < 0.55:
        x = rng.choice(marks) + rng.choice((-1, 1))
    elif r < 0.62:
        x = rng.choice((0, total, total + 1))
    else:
        x = rng.randint(0, total)
    asked.append(min(10**14, max(0, x)))
print(n, len(tracks), q)
for t in tracks:
    print(*t)
print(*asked)
