import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, dim, who, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "hub")
    m = n if full else rng.randint(1, n)
    c = dim if full else rng.randint(1, dim)
    size = {"full": 60, "tie": 1, "far": 1000, "hub": 200}.get(kind, 6)
    names = [rng.randint(0, 10 ** 9) for _ in range(who)]
    if kind == "alone":
        names = rng.sample(range(1000), m)
        runner = names[:]
        if m > 2 and rng.random() < 0.5:
            runner[-1] = runner[0]
    elif kind == "one":
        runner = [names[0]] * m
    else:
        runner = [rng.choice(names) for _ in range(m)]
    margin = rng.choice([0.1, 0.5, 1.0, 3.0]) if kind != "hub" else 100.0
    out.append("%d %d %.2f" % (m, c, margin))
    if kind == "hub":
        runner[0] = 1000000000 if names[0] != 1000000000 else 7
        runner[1] = runner[0]
    out.append(" ".join(map(str, runner)))
    for i in range(m):
        if kind == "hub" and i < 2:
            out.append(" ".join(["0"] * c))
        else:
            out.append(" ".join(str(rng.randint(-size, size)) for _ in range(c)))
print("\n".join(out))
