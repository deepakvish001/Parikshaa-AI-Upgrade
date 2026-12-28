import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 300 if kind == "full" else rng.choice([2, 5, 60])
    limit = rng.randint(0, top)
    first = [rng.randint(0, top) for _ in range(m)]
    second = [rng.randint(0, top) for _ in range(m)]
    if kind == "same":
        second = [min(300, x + rng.randint(0, 1)) for x in first]
    if kind == "against":
        second = [max(0, top - x) for x in first]
        limit = top // 2
    if kind == "on":
        limit = rng.randint(1, top)
        first = [rng.choice([limit - 1, limit, limit + 1, limit]) for _ in range(m)]
        second = [rng.choice([limit - 1, limit, limit + 1, limit]) for _ in range(m)]
    out += ["%d %d" % (m, limit), " ".join(map(str, first)), " ".join(map(str, second))]
print("\n".join(out))
