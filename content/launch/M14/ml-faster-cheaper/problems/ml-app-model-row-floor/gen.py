import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, b, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fulltie", "big")
    a = m if full else rng.randint(1, m)
    c = n if full else rng.randint(1, n)
    e = b if full else rng.randint(1, b)
    r = rng.randint(1, max(1, c // 10)) if full else rng.randint(0, c)
    if kind == "uneven" and c > 1:
        r = rng.randint(1, c - 1)
    low = max(1, a * r)
    keep = max(low, a * c // 5) if full else rng.randint(low, a * c)
    if kind == "all":
        keep = a * c
    out.append("%d %d %d %d %d" % (a, c, e, keep, r))
    for i in range(a):
        if kind in ("tie", "fulltie"):
            row = [rng.choice([-2000, -1000, 0, 1000, 2000]) for _ in range(c)]
        elif kind == "big":
            row = [1000 * (rng.randint(-1, 1) if i % 3 == 0 else rng.randint(-9, 9)) for _ in range(c)]
        elif kind in ("uneven", "full") and i % 3 == 0:
            row = [rng.randint(-300, 300) for _ in range(c)]
        else:
            row = [rng.randint(-9999, 9999) for _ in range(c)]
        out.append(" ".join("%g" % (v / 1000) for v in row))
    for _ in range(e):
        out.append(" ".join("%g" % (rng.randint(-1, 5) if kind == "big" else rng.randint(-50, 50) / 10) for _ in range(c)))
print("\n".join(out))
