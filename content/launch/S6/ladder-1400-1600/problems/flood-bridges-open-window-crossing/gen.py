import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, W = A[1], A[2], A[3], A[4]
if kind == "chain":
    bridges = [(v, v + 1, rng.randint(1, W), W, rng.randint(1, W)) for v in range(n - 1, 0, -1)]
else:
    bridges = []
    if kind == "connected":
        bridges = [(rng.randint(1, v - 1), v) for v in range(2, n + 1)]
    while len(bridges) < m:
        bridges.append((rng.randint(1, n), rng.randint(1, n)))
    rng.shuffle(bridges)
    full = []
    for u, v in bridges:
        a = rng.randint(1, W)
        full.append((u, v, rng.randint(1, min(10**6, a + W // 6)), a, rng.randint(1, W)))
    bridges = full
print(n, len(bridges))
for x in bridges:
    print(*x)
