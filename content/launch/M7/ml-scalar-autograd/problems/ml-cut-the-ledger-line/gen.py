import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    a = round(rng.uniform(-20, 20) if kind != "small" else rng.uniform(-2, 2), 2)
    w, b = [round(rng.uniform(-1, 1), 2) for _ in range(2)]
    if kind == "flat":
        w = 0
    if kind == "steep":
        w, b = rng.choice([-3, 3]), rng.choice([-3, 0, 3])
    xs = [round(rng.uniform(-3, 3), 2) for _ in range(m)]
    if kind == "same":
        xs = [xs[0]] * m
    ms = [rng.choice([0, 20]) if kind == "steep" else round(rng.uniform(0, 20), 1) for _ in range(m)]
    out += [str(m), "%s %s %s" % (a, w, b), " ".join(map(str, xs)), " ".join(map(str, ms))]
print("\n".join(out))
