import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, height, width, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for q in range(t):
    if kind == "full":
        m, H, W = n, height, width
    else:
        m, H, W = rng.randint(1, n), rng.randint(1, height), rng.randint(1, width)
    k = rng.randint(2, 10) if kind == "full" else rng.randint(2, 5)
    mode = "cover" if kind == "cover" else "swap" if kind in ("chain", "corner") else rng.choice(["swap", "swap", "cover"])
    out.append("%d %d %d %d" % (m, H, W, k))
    out.append("%s %d" % (mode, rng.randint(0, 255)))
    for i in range(m):
        out.append(" ".join(str(rng.randint(0, 255)) for _ in range(H * W)))
    out.append(" ".join(str(rng.randrange(k)) for _ in range(m)))
    if kind == "chain":
        out.append(" ".join(str(max(0, i - 1)) for i in range(m)))
    else:
        out.append(" ".join(str(rng.randrange(m)) for _ in range(m)))
    for i in range(m):
        if kind == "corner":
            r, c = rng.choice([0, H - 1]), rng.choice([0, W - 1])
        else:
            r, c = rng.randrange(H), rng.randrange(W)
        big = rng.random() < 0.15
        h = rng.randint(0, 2 * H) if big else rng.randint(0, H)
        w = rng.randint(0, 2 * W) if big else rng.randint(0, W)
        if kind in ("chain", "corner"):
            h, w = max(h, 1), max(w, 1)
        out.append("%d %d %d %d" % (r, c, h, w))
print("\n".join(out))
