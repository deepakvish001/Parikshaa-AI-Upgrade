import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    H, W = rng.randint(1, n), rng.randint(1, n)
    if kind == "full":
        H, W = n, n - 47
    if kind == "line":
        if rng.random() < 0.5:
            H = 1
        else:
            W = 1
    top = 255 if kind in ("mix", "full") else rng.choice([1, 2, 255])
    if kind == "box":
        a, b = sorted([rng.randint(0, H - 1), rng.randint(0, H - 1)])
        c, d = sorted([rng.randint(0, W - 1), rng.randint(0, W - 1)])
        paper, ink = rng.randint(180, 255), rng.randint(0, 80)
        rows = [[ink if (a <= i <= b and c <= j <= d and (i in (a, b) or j in (c, d))) else paper for j in range(W)] for i in range(H)]
    else:
        rows = [[rng.randint(0, top) for _ in range(W)] for _ in range(H)]
    out.append("%d %d" % (H, W))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
