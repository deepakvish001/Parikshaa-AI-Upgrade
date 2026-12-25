import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, kind = A[1], A[2], A[3], A[4]
s = [rng.randint(1, top) for _ in range(n)]
lanes = []
if kind == "chain":
    lanes = [(i, i + 1) for i in range(1, n)]
    for _ in range(m - len(lanes)):
        u = rng.randint(1, n - 1)
        lanes.append((u, rng.randint(u + 1, min(n, u + 5))))
elif kind == "nopath":
    cut = rng.randint(1, n - 1)
    for _ in range(m):
        u = rng.randint(1, n - 1)
        v = rng.randint(u + 1, n)
        if not (u <= cut < v):
            lanes.append((u, v))
elif kind == "decoys":
    # the only trail is low; many distinct high counters lead nowhere
    half = n // 2
    s = [rng.randint(1, 50) for _ in range(half)] + [10**9 - i for i in range(n - half - 1)] + [rng.randint(1, 50)]
    lanes = [(i, i + 1) for i in range(1, half)] + [(half, n)]
    lanes += [(rng.randint(1, half), v) for v in range(half + 1, min(n, half + 1 + m - half))]
elif kind == "layers":
    # two counters a layer, every counter of a layer to every counter of the next
    last = [1]
    for i in range(2, n - 1, 2):
        lanes += [(u, v) for u in last for v in (i, i + 1)]
        last = [i, i + 1]
    lanes += [(u, n) for u in last]
else:
    for _ in range(m):
        u = rng.randint(1, n - 1)
        lanes.append((u, rng.randint(u + 1, n)))
    if kind == "joined":
        lanes += [(1, rng.randint(2, n)), (rng.randint(1, n - 1), n)]
lanes = lanes[:40000]
rng.shuffle(lanes)
print(n, len(lanes))
print(*s)
for u, v in lanes:
    print(u, v)
