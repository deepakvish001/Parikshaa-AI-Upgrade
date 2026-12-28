import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    e = d if kind in ("full", "half") else rng.randint(1, d)
    g = rng.choice([0, 0, 1, e, rng.randint(0, e)]) if kind != "full" else rng.choice([0, rng.randint(0, e // 10)])
    g = min(g, e)
    free = e + 1 - g
    if kind == "half":
        n, q = 2 * free, 0.5
    elif kind == "edge":
        n, q = max(1, free + rng.randint(-1, 2)), rng.choice([0.99, 0.95, 0.75, 0.875])
    elif kind == "full":
        n = min(1000000, max(1, int(free * rng.choice([1.9, 1.99, 2, 2.01, 2.2, 5]))))
        q = rng.uniform(0.01, 0.99)
    else:
        n, q = rng.randint(1, 3 * free + 3), rng.choice([0.5, rng.uniform(0.01, 0.99)])
    out.append("%d %d %d %.4f" % (n, e, g, q))
print("\n".join(out))
