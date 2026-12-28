import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, width, longest, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "zeros")
    w = width if full else rng.randint(1, width)
    m = n if full else rng.randint(1, n)
    top = 0 if kind == "zeros" else 1 if kind == "small" else 50000
    out.append("%d %d" % (m, w))
    for _ in range(m):
        size = rng.randint(1, min(longest, w))
        if kind == "exact":
            size = rng.choice([w, max(1, w // 2), w - w // 2])
        out.append(" ".join(map(str, [size] + [rng.randint(0, top) for _ in range(size)])))
print("\n".join(out))
