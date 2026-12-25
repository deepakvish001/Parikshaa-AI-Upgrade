import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
half = n // 2
def mirror(pairs):
    out = [p[0] for p in pairs] + [p[1] for p in reversed(pairs)]
    return out
def one():
    return rng.randint(1, m)
if kind == "random":
    pairs = [(one(), one()) for _ in range(half)]
elif kind == "same":
    t = rng.randint(2, 2 * m)
    pairs = []
    for _ in range(half):
        x = rng.randint(max(1, t - m), min(m, t - 1))
        pairs.append((x, t - x))
elif kind == "ends":
    pairs = [rng.choice([(1, 1), (m, m), (1, m)]) for _ in range(half)]
elif kind == "low":
    pairs = [(1, 1) if i % 2 else (m, m) for i in range(half)]
elif kind == "gap":
    small = max(1, m // 4)
    pairs = []
    for i in range(half):
        if i % 2:
            pairs.append((rng.randint(1, small), rng.randint(1, small)))
        else:
            pairs.append((rng.randint(m - small + 1, m), rng.randint(m - small + 1, m)))
elif kind == "reversed":
    pairs = []
    for _ in range(half):
        x, y = one(), one()
        pairs.append((max(x, y), min(x, y)))
elif kind == "large":
    pairs = [(m, one()) for _ in range(half)]
elif kind == "edge":
    pairs = [(m, m)] * (half - half // 3) + [(1, rng.randint(1, max(1, m // 2))) for _ in range(half // 3)]
    rng.shuffle(pairs)
print(n, m)
print(*mirror(pairs))
