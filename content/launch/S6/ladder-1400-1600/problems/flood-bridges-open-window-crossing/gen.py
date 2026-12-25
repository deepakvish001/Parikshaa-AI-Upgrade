import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind n m W. kind: random, connected, chain (listed backwards); back (a chain whose bridges are
# written far end first); toolong (short cuts that are open too briefly); exact (each second crossing ends
# exactly at closing); cheaplater (slow direct bridges, a quick long chain is better); stale (one hub is
# offered a better time thousands of times and has many bridges).
kind, n, m, W = A[1], A[2], A[3], A[4]
if kind in ("back", "toolong", "exact", "cheaplater", "stale"):
    if kind == "back":
        bridges = [(v + 1, v, rng.randint(1, W), W, rng.randint(1, W)) for v in range(1, n)]
    elif kind == "toolong":
        bridges = [(v, v + 1, rng.randint(1, W), W, rng.randint(1, W)) for v in range(1, n)]
        bridges += [(v, min(n, v + rng.randint(2, 50)), W + 1, W, 1) for v in range(1, n)]
    elif kind == "exact":
        bridges = [(v, v + 1, W, 2 * W, rng.randint(1, W)) for v in range(1, n)]
        bridges = [(u, v, w, a, W) for u, v, w, a, _ in bridges]
    elif kind == "cheaplater":
        bridges = [(1, v, W, W, 1) for v in range(2, n + 1)] + [(v - 1, v, 1, W, 1) for v in range(2, n + 1)]
    else:
        k = n // 3
        hub = k + 2
        bridges = []
        for i in range(2, k + 2):
            bridges += [(1, i, i, W, 1), (i, hub, W // 2 - 2 * i, W, 1)]
        bridges += [(hub, v, rng.randint(1, 100), W, 1) for v in range(hub + 1, n + 1)]
    rng.shuffle(bridges)
    print(n, len(bridges))
    for x in bridges:
        print(*x)
    sys.exit()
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
