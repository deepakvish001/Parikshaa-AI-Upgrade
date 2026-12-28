import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, f, n, kind = A
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "zero60")
    ff, m = (f, n) if full else (rng.randint(1, f), rng.randint(1, n))
    lo, hi = (0.75, 1.3) if full else (0.0, 3.0) if kind == "wide" else (0.4, 2.2)
    base = rng.randint(200, 1000)
    usual = [round(rng.uniform(0.85, 1.15) if full else rng.uniform(lo, hi), 3) for _ in range(m)]
    if kind in ("zeros", "zero60"):
        for _ in range(rng.randint(1, 2)):
            usual[rng.randrange(m)] = 0.0
    if kind == "ones":
        usual = [1.0] * m
    rows = []
    for _ in range(ff):
        x = [round(rng.uniform(lo, hi), 3) for _ in range(m)]
        for j in range(m):
            if kind == "ones":
                x[j] = rng.choice([1, 1, 2, 0.5])
            if kind == "zeros" and rng.random() < 0.3:
                x[j] = 0
            if rng.random() < 0.1:
                x[j] = usual[j]
        while True:
            top = float(base)
            for a, b in zip(usual, x):
                top *= max(a, b)
            if top <= 999999:
                break
            j = max(range(m), key=lambda i: x[i])
            if x[j] <= usual[j]:
                base = max(1, base // 2)
            else:
                x[j] = usual[j]
        rows.append(x)
    out.append("%d %d %d" % (ff, m, base))
    out += [" ".join("%g" % v for v in r) for r in [usual] + rows]
print("\n".join(out))
