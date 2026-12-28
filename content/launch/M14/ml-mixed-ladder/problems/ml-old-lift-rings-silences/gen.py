import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "swing") else rng.randint(1, n)
    s = rng.randint(1, 5) if kind != "full" else 20
    start = rng.choice([0.5, 0.01, 0.001, 0.000001, 0.999999, rng.uniform(0.001, 0.3)])
    hit, false = [], []
    for _ in range(s):
        h, f = rng.uniform(0.3, 0.99), rng.uniform(0.01, 0.6)
        if kind == "ends":
            h, f = rng.choice([0.001, 0.5, 0.999]), rng.choice([0.001, 0.5, 0.999])
        if kind == "swing":
            h, f = rng.uniform(0.85, 0.9), rng.uniform(0.1, 0.15)
        if kind == "full":
            h, f = rng.uniform(0.4, 0.6), rng.uniform(0.4, 0.6)
        hit.append(round(h, 3))
        false.append(round(f, 3))
    which = [rng.randrange(s) for _ in range(m)]
    worn = rng.random() < 0.5
    rang = [1 if rng.random() < (hit if worn else false)[j] else 0 for j in which]
    if kind == "swing":
        cut = m // 2 - rng.randint(0, 5)
        rang = [1 if i < cut else 0 for i in range(m)]
        if rng.random() < 0.5:
            rang = [1 - r for r in rang]
    if kind == "quiet":
        rang = [0] * m
    out += ["%.6f %d %d" % (start, s, m), " ".join("%.3f" % x for x in hit), " ".join("%.3f" % x for x in false)]
    out += [" ".join(map(str, which)), " ".join(map(str, rang))]
print("\n".join(out))
