import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, qq, mm, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    q = qq if kind == "full" else rng.randint(1, qq)
    m = mm if kind == "full" else rng.randint(1, mm)
    s = max(1, m // 2) if kind == "full" else rng.randint(1, m)
    k = rng.randint(1, m + 2)
    if kind == "full":
        k = rng.choice([10, 50, m])
    if kind == "deep":
        k, s = 1, m
    rate = {"rare": 0.08, "full": 0.05, "none": 0.0, "deep": 0.3}.get(kind, 0.5)
    g = [[rng.randint(1, 5) if rng.random() < rate else 0 for _ in range(m)] for _ in range(q)]
    out.append("%d %d %d %d" % (q, m, s, k))
    out += [" ".join(map(str, r)) for r in g]
    out += [" ".join(map(str, rng.sample(range(m), s))) for _ in range(q)]
print("\n".join(out))
