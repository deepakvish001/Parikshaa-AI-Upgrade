import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, k, kind = A
out = [str(t)]


def rows(count, size, top):
    return [[rng.randint(-top, top) / 8 for _ in range(size)] for _ in range(count)]


for _ in range(t):
    if kind == "full":
        nn, mm, kk = n, m, k
    else:
        nn, mm, kk = rng.randint(1, n), rng.randint(1, m), rng.randint(1, k)
    top = {"tie": 2, "full": 160}.get(kind, rng.choice([8, 40]))
    Z, E = rows(nn, kk, top), rows(mm, kk, top)
    if kind == "copies":
        E = [rng.choice(E)[:] for _ in range(mm)]
    if kind == "one":
        E = [[v + 10 for v in e] for e in E]
        E[rng.randrange(mm)] = [0.0] * kk
    gamma = rng.choice([0, 0.25, 0.25, 1, 2.5])
    out.append("%d %d %d %.2f" % (nn, mm, kk, gamma))
    out += [" ".join("%.3f" % v for v in r) for r in Z + E]
    out += [" ".join("%.3f" % rng.uniform(-2, 2) for _ in range(kk)) for _ in range(nn)]
print("\n".join(out))
