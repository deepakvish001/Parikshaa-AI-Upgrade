import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = m if kind == "full" else rng.randint(1, m)
    d = 3 if kind == "full" else rng.randint(1, 3)
    p = rng.randint(1, 4)
    top = 10000 if kind in ("full", "wide") else rng.choice([2, 5, 12])
    k = rng.randint(1, a)
    if kind == "few":
        k = min(a, rng.randint(1, 3))
    if kind == "all":
        k = a
    if kind == "full":
        k = rng.randint(2, 30)
    out.append("%d %d %d %d %d" % (a, d, p, b, k))
    for _ in range(a):
        out.append(" ".join([str(rng.randint(0, top)) for _ in range(d)] + ["%.1f" % (rng.randint(-10000, 10000) / 10) for _ in range(p)]))
    for _ in range(b):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(d)))
print("\n".join(out))
