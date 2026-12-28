import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for case in range(t):
    k = rng.choice(["bowl", "pass", "flat", "early"]) if kind == "mix" else kind
    big = kind in ("full", "wide")
    m = d if big else rng.randint(1 if k == "bowl" else 2, d)
    r = max(1, m - 1) if k == "flat" else m
    if big:
        r = 12
    L = [[rng.randint(-3, 3) for _ in range(r)] for _ in range(m)]
    M = [[sum(L[i][q] * L[j][q] for q in range(r)) for j in range(m)] for i in range(m)]
    if k != "flat":
        for i in range(m):
            M[i][i] += rng.randint(2, 9) + (40 if big else 0)
    if k == "pass":
        for i in rng.sample(range(m), rng.randint(1, max(1, m // 2))):
            M[i][i] -= rng.randint(10, 40)
    if k == "pass":
        steps = rng.randint(1, 5)
    elif k == "flat":
        steps = rng.randint(1, m)
    elif k == "early" or kind == "wide":
        steps = rng.randint(1, max(1, m - 1)) if not big else rng.randint(4, 9)
    else:
        steps = 80 if big else m + rng.randint(0, 5)
    out.append("%d %d %s" % (m, steps, rng.choice(["1e-6", "1e-4", "0.01"]) if k != "early" else "1e-6"))
    out += [" ".join(map(str, row)) for row in M]
    for size in (99 if big else 20, 9, 9):
        out.append(" ".join(str(rng.randint(-size, size)) for _ in range(m)))
print("\n".join(out))
