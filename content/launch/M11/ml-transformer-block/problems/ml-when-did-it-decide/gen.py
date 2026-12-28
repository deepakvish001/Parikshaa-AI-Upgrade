import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, l, n, d, v, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    L = l if full else rng.randint(1, l)
    N = n if full else rng.randint(1, n)
    D = d if full else rng.randint(2, d)
    V = v if full else rng.randint(2, v)
    top = 10 if kind == "loud" else 1.5
    out.append("%d %d %d %d" % (L, N, D, V))
    now = [[rng.uniform(-2, 2) for _ in range(D)] for _ in range(N)]
    rows = [r[:] for r in now]
    for _ in range(L):
        for r in now:
            still = kind == "still" and rng.random() < 0.6
            for c in range(D):
                r[c] = max(-99, min(99, (0.7 * r[c] if kind == "flip" else r[c]) + (0 if still else rng.uniform(-2, 2))))
        rows += [r[:] for r in now]
    out += [" ".join("%.2f" % x for x in r) for r in rows]
    out.append(" ".join("%.2f" % rng.uniform(0.3, top) for _ in range(D)))
    out.append(" ".join("%.2f" % rng.uniform(-top / 2, top / 2) for _ in range(D)))
    out += [" ".join("%.2f" % rng.uniform(-top, top) for _ in range(D)) for _ in range(V)]
print("\n".join(out))
