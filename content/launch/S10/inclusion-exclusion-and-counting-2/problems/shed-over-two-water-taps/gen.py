import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "crowd", "line", "full", "tiny", "corner"):
    W, H = rng.randint(1, 8), rng.randint(1, 8)
    if kind == "line":
        H = 1
    a, b = rng.randint(1, W), rng.randint(1, H)
    if kind == "full":
        a, b = W, H
    elif kind == "crowd":
        a, b = max(a, (W + 1) // 2), max(b, (H + 1) // 2)
    elif kind == "tiny":
        a, b = 1, 1 if rng.random() < 0.5 else min(2, H)
    cells = [(x, y) for x in range(1, W + 1) for y in range(1, H + 1)]
    if kind == "corner":
        cells.sort(key=lambda c: min(c[0], W + 1 - c[0]) + min(c[1], H + 1 - c[1]))
        cells = cells[:8]
    k = rng.randint(1, min(8, len(cells)))
    taps = rng.sample(cells, k)
else:
    W = H = 10**5
    k = 16
    if kind == "cluster":
        a = b = 50000
        taps = set()
        while len(taps) < k:
            taps.add((rng.randint(49990, 50010), rng.randint(49990, 50010)))
    elif kind == "spread":
        a, b = rng.randint(40000, 70000), rng.randint(40000, 70000)
        taps = set()
        while len(taps) < k:
            taps.add((rng.randint(1, W), rng.randint(1, H)))
    elif kind == "edge":
        a, b = 30000, 60000
        taps = set()
        while len(taps) < k:
            taps.add((rng.choice([1, 2, W, W - 1, 30000]), rng.randint(1, H)))
    elif kind == "small":
        a, b = 3, 3
        taps = set()
        while len(taps) < k:
            taps.add((rng.randint(1, 6), rng.randint(1, 6)))
    else:
        a, b = 99999, 2
        taps = set()
        while len(taps) < k:
            taps.add((rng.randint(1, W), rng.randint(1, 4)))
    taps = sorted(taps)
    rng.shuffle(taps)
print(W, H, a, b, len(taps))
for x, y in taps:
    print(x, y)
