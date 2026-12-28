import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    full = kind.startswith("full")
    m = n if full else rng.randint(max(1, n // 2), n)
    kk = k if full else rng.randint(1 if kind == "mix" else 2, k)
    top = 100 if full or kind == "real" else 9
    eps = rng.choice([0.1, 0.2, 0.3, 0.5])
    if kind == "greedy":
        eps = 0
    alpha = rng.choice([0.05, 0.1, 0.2, 0.3, 0.5, 0.6, 1])
    level = [rng.randint(0, top) for _ in range(kk)]
    turn = rng.randint(m // 3, m - 1)
    rows = []
    for t in range(m):
        if t == turn or (full and t % 2500 == 2499):
            level = [top - v for v in level] if kind != "flat" else level
        wobble = 0 if kind == "flat" else max(1, top // 10)
        rows.append([max(0, min(100, v + rng.randint(-wobble, wobble))) for v in level])
    if kind == "edge":
        coins = [rng.choice([eps, eps, 0.05, 0.9]) for _ in range(m)]
    else:
        coins = [rng.randint(0, 99) / 100 for _ in range(m)]
    out.append("%d %d %g %g" % (m, kk, eps, alpha))
    out += [" ".join(map(str, r)) for r in rows]
    out.append(" ".join("%g" % x for x in coins))
    out.append(" ".join(str(rng.randrange(kk)) for _ in range(m)))
print("\n".join(out))
