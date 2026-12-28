import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "path", "back")
    a = n if big else rng.randint(1, n)
    b = k if big else rng.randint(1, k)
    rate = {"full": 1.5 / a, "path": 0.0, "back": 0.0}.get(kind, rng.choice([0.8, 1.2, 2.0]) / a)
    feeds = [[1 if rng.random() < rate else 0 for _ in range(a)] for _ in range(a)]
    name = list(range(a))
    if kind == "back":
        name.reverse()
    if kind in ("path", "back"):
        for x, y in zip(name, name[1:]):
            feeds[x][y] = 1
    web = [1 if rng.random() < (0.1 if big else 0.4) else 0 for _ in range(a)]
    sealed = [1 if not web[i] and rng.random() < (0.004 if kind in ("path", "back") else 0.25 if kind == "seal" else 0.08) else 0 for i in range(a)]
    if kind in ("path", "back"):
        web[name[0]], sealed[name[0]] = 1, 0
    uses = [[1 if rng.random() < (2.0 / a if big else 0.4) else 0 for _ in range(a)] for _ in range(b)]
    risky = [1 if rng.random() < 0.75 else 0 for _ in range(b)]
    high = sum(web)
    seen = [rng.choice([-1, rng.randint(0, high), rng.randint(0, high), high]) for _ in range(b)]
    out.append("%d %d" % (a, b))
    out += ["".join(map(str, r)) for r in feeds + [web, sealed] + uses + [risky]]
    out.append(" ".join(map(str, seen)))
print("\n".join(out))
