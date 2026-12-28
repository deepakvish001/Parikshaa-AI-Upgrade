import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, groups, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "falling", "few")
    m = n if full else rng.randint(1, n)
    g = groups if full else rng.randint(1, groups)
    ids = [rng.randint(0, 10 ** 9) for _ in range(g)] if g <= 60 and not full else list(range(g))
    top = 99 if full else rng.choice([1, 2, 4])
    span = 99999 if kind in ("full", "real") else rng.choice([1, 3, 8])
    search, grades, scores = [], [], []
    for _ in range(m):
        search.append(rng.choice(ids))
        x = rng.randint(0, top)
        if kind == "same":
            x = 3
        grades.append(x)
        if kind == "falling":
            y = 99999 - 1000 * x - rng.randint(0, 99)
        elif kind == "full":
            y = min(99999, max(0, int(rng.gauss(20000 + 600 * x, 15000))))
        elif kind == "real":
            y = min(99999, 20000 * x + rng.randint(0, 30000))
        else:
            y = rng.randint(0, span)
        scores.append(y)
    if kind == "sorted":
        search.sort()
    out += [str(m), " ".join(map(str, search)), " ".join(map(str, grades)), " ".join(map(str, scores))]
print("\n".join(out))
