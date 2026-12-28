import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "bigfew")
    a = n if full else rng.randint(1, n)
    b = m if full else rng.randint(1, m)
    c = d if full else rng.randint(1, d)
    lo, hi = {"tie": (-1, 2), "mix": (-20, 40)}.get(kind, (-999, 9999))
    if kind == "far":
        lo, hi = 9000, 9999
    out.append("%d %d %d" % (a, b, c))
    depots = [[rng.randint(lo, hi) for _ in range(c)] for _ in range(b)]
    for _ in range(a):
        if kind == "bigfew" and rng.random() < 0.5:
            row = [min(9999, max(-999, v + rng.randint(-3, 3))) for v in rng.choice(depots)]
        else:
            row = [rng.randint(lo, hi) for _ in range(c)]
        out.append(" ".join(map(str, row)))
    out += [" ".join(map(str, q)) for q in depots]
print("\n".join(out))
