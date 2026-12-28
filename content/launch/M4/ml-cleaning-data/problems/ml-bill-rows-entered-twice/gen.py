import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "far") else rng.randint(1, n)
    w = c if kind in ("full", "far") else rng.randint(1, c)
    if kind == "full":
        pool = [[rng.randint(-1000000, 1000000) for _ in range(w)] for _ in range(max(1, m * 3 // 5))]
        rows = [rng.choice(pool) for _ in range(m)]
    elif kind == "far":
        half = [[rng.randint(1000, 9999)] + [rng.randint(1, 60) for _ in range(w - 1)] for _ in range((m + 1) // 2)]
        rows = (half + half)[:m]
    elif kind == "swap":
        base = [rng.randint(-2, 2) for _ in range(w)]
        rows = []
        for _ in range(m):
            rng.shuffle(base)
            rows.append(list(base))
    elif kind == "same":
        rows = [[rng.randint(-9, 9)] * w] * m
    else:
        rows = [[rng.randint(0, 2) for _ in range(w)] for _ in range(m)]
    out.append("%d %d" % (m, w))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
