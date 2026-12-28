import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    H, W = rng.randint(1, n), rng.randint(1, n)
    if kind == "full":
        H, W = n, n - 100
    ink, paper, part = rng.randint(10, 90), rng.randint(150, 245), rng.choice([0.03, 0.1, 0.3, 0.5])
    few = [rng.randint(0, 255) for _ in range(rng.randint(1, 3))]
    step = rng.choice([1, 10, 50])
    rows = []
    for _ in range(H):
        row = []
        for _ in range(W):
            if kind in ("scan", "full"):
                v = rng.gauss(ink, 18) if rng.random() < part else rng.gauss(paper, 12)
            elif kind == "few":
                v = rng.choice(few)
            elif kind == "even":
                v = step * rng.randint(0, 4)
            else:
                v = rng.randint(0, 255)
            row.append(min(255, max(0, int(round(v)))))
        rows.append(row)
    if kind == "speck":
        base = rng.randint(100, 200)
        rows = [[base + rng.randint(0, 30) for _ in range(W)] for _ in range(H)]
        rows[rng.randint(0, H - 1)][rng.randint(0, W - 1)] = rng.choice([0, 255])
    out.append("%d %d" % (H, W))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
