import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    kk = k if full else rng.randint(1, k)
    out.append("%d %d %g" % (m, kk, rng.choice([1, 2.5, 10, 100])))
    rows, oks = [], []
    for _ in range(m):
        base = {"mix": 0, "full": 0, "blocked": 0, "low": -500, "high": 2000, "wild": 0}[kind]
        spread = 4 if kind != "wild" else 3000
        free = {"blocked": 0.25}.get(kind, 0.7)
        ok = [1 if rng.random() < free else 0 for _ in range(kk)]
        row = [round(base + rng.uniform(-spread, spread), 2) if o else rng.choice([9999, -9999, 0, 3]) for o in ok]
        rows.append(" ".join("%g" % x for x in row))
        oks.append(" ".join(map(str, ok)))
    out += rows + oks
print("\n".join(out))
