import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind, heads, n, width, L = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for case in range(t):
    k = kind if kind != "mix" else rng.choice(["plain", "repeat", "short", "whole", "strong", "same"])
    full = kind in ("long", "wide")
    H = heads if full else rng.randint(1, heads)
    N = n if full else rng.randint(1, n)
    d = width if full else rng.randint(1, width)
    m = max(1, width // 2) if full else rng.randint(1, width)
    seg = L if full else rng.randint(1, L)
    if k == "whole":
        seg = N + rng.randint(0, 3)
    if k == "short":
        seg = 1
    out.append("%d %d %d %d %d" % (H, N, d, m, seg))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(H)))
    size = 5.0 if k == "strong" else 1.5
    for h in range(H):
        page = []
        for i in range(N):
            row = [rng.uniform(-size, size) for _ in range(2 * d)] + [rng.uniform(-2, 2) for _ in range(m)]
            if k == "same":
                row[2 * d:] = [1.5] * m
            if k == "repeat" and i >= seg:
                row = page[i - seg]
            page.append(row)
        out += [" ".join("%.3f" % v for v in row) for row in page]
print("\n".join(out))
