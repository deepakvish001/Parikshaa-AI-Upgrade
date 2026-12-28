import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 1000 if kind in ("full", "wide") else 12
    b = [rng.randint(0, top) for _ in range(m)]
    if kind == "same":
        b = [b[0]] * m
    w = [rng.randint(1, 10 if kind != "even" else 1) for _ in range(m)]
    a = rng.randint(0, top)
    if kind == "far":
        a = rng.choice([0, 1000])
    c = rng.randint(1, 400) / 100
    if kind == "weak":
        c = rng.randint(1, 20) / 100
    if kind == "strong":
        c = rng.randint(1000, 10000)
    if kind == "full":
        c = rng.choice([50.0, 500.0, 5000.0])
    out += ["%d %d %.2f" % (m, a, c), " ".join(map(str, b)), " ".join(map(str, w))]
print("\n".join(out))
