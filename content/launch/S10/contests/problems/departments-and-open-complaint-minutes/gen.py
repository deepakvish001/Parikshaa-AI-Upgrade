import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, k, m = A[1], A[2], A[3]
d = [rng.randint(1, 10) for _ in range(k)]
masks = []
full = (1 << k) - 1


def some(c):
    return rng.sample(range(k), min(c, k))


if kind == "random":
    masks = [some(rng.randint(1, k)) for _ in range(m)]
elif kind == "pairs":
    masks = [some(2) for _ in range(m)]
elif kind == "triples":
    masks = [some(3) for _ in range(m)]
elif kind == "equaltime":
    d = [rng.randint(1, 5)] * k
    masks = [some(rng.randint(1, 3)) for _ in range(m)]
elif kind == "single":
    masks = [some(1) for _ in range(m)]
elif kind == "full":
    masks = [some(k) for _ in range(m)]
elif kind in ("chain", "ring"):
    p = some(k)
    links = [[p[i], p[i + 1]] for i in range(k - 1)]
    if kind == "ring" and k > 2:
        links.append([p[-1], p[0]])
    links = links or [[0]]
    masks = [links[i] if i < len(links) else rng.choice(links) for i in range(m)]
    d = [rng.choice([1, 1, 2, 10]) for _ in range(k)]
elif kind == "groups":
    p = some(k)
    parts = [p[i::3] for i in range(3) if p[i::3]]
    for _ in range(m):
        g = rng.choice(parts)
        masks.append(rng.sample(g, rng.randint(1, len(g))) if rng.random() < 0.9 else some(2))
elif kind == "longshort":
    # a long session that nobody shares and short ones that everybody shares
    d = [rng.randint(1, 3) for _ in range(k)]
    for i in rng.sample(range(k), max(1, k // 3)):
        d[i] = rng.randint(50, 100)
    masks = [some(rng.randint(2, 3)) for _ in range(m)]
elif kind == "hubs":
    masks = [[0, rng.randrange(1, k)] if k > 1 and rng.random() < 0.8 else some(rng.randint(1, 4)) for _ in range(m)]
elif kind == "max":
    d = [10**6] * k
    masks = [some(k) for _ in range(m)]
else:
    d = [rng.randint(10**5, 10**6) for _ in range(k)]
    masks = [some(rng.randint(2, 5)) for _ in range(m)]
print(k, len(masks))
print(*d)
for need in masks:
    print(len(need), *(x + 1 for x in need))
