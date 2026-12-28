import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = d if kind in ("full", "season") else rng.randint(1, d)
    q = 50 if kind == "full" else rng.randint(1, min(50, top))
    if kind == "season":
        b = [max(0, int(3000 + 2500 * (1 - abs(2 * j / m - 1)) * rng.random() + rng.randint(0, 200))) for j in range(m)]
    elif kind == "equal":
        b = [rng.randint(1, 9)] * m
    elif kind == "gaps":
        b = [rng.choice([0, 0, rng.randint(1, 20)]) for _ in range(m)]
    elif kind == "spike":
        b = [rng.randint(1, 5) for _ in range(m)]
        b[rng.randrange(m)] = 60
    elif kind == "full":
        b = [rng.choice([rng.randint(50000, 100000), rng.randint(1000, 60000), 0 if rng.random() < 0.1 else 20000]) for _ in range(m)]
    else:
        b = [rng.randint(0, 12) for _ in range(m)]
    if sum(b) == 0:
        b[rng.randrange(m)] = 1
    sizes = [rng.randint(1, top) for _ in range(q)]
    if kind == "full":
        sizes[rng.randrange(q)] = top
    out += ["%d %d" % (m, q), " ".join(map(str, b)), " ".join(map(str, sizes))]
print("\n".join(out))
