import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, side, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for i in range(t):
    near = 8 if (seed + i) % 2 else 4
    least = rng.choice([1, 1, 2, 3, 4])
    H, W = rng.randint(1, side), rng.randint(1, side + 3)
    fill = 0.45 if near == 8 else 0.6
    if kind == "dots":
        fill = 0.25
    if kind == "full":
        H, W = side, 148000 // t // side
        least = rng.choice([1, 5, 40])
    rows = [[1 if rng.random() < fill else 0 for _ in range(W)] for _ in range(H)]
    if kind == "snake":
        H, W = side, 148000 // t // side
        least = rng.randint(1, 1000)
        rows = [[1] * W if r % 2 == 0 else [0] * W for r in range(H)]
        for r in range(1, H, 2):
            rows[r][W - 1 if r % 4 == 1 else 0] = 1
    if kind == "comb":
        H, W = side, 148000 // t // side
        rows = [[1 if c % 2 == 0 else 0 for c in range(W)] for r in range(H)]
        for c in range(1, W, 2):
            rows[H - 1 - rng.randrange(max(1, H // 2))][c] = 1
    out.append("%d %d %d %d" % (H, W, near, least))
    out += ["".join(map(str, row)) for row in rows]
print("\n".join(out))
