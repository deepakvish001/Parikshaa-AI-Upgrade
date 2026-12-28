import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind, B, D, N, S = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for case in range(t):
    k = kind if kind != "mix" else rng.choice(["plain", "calm", "loud", "fresh", "one", "mid"])
    full = kind in ("big", "many")
    b = B if full else rng.randint(1, B)
    d = D if full else rng.randint(1, D)
    n = N if full else rng.randint(1, N)
    s = S if full else rng.randint(1, S)
    w = {"calm": rng.choice([0, 1, 0.5]), "loud": rng.choice([5, 8, 10])}.get(k, rng.choice([1.5, 2, 3, 4]))
    eta = {"fresh": rng.choice([1, 0.7]), "plain": 0}.get(k, rng.choice([0, 0, 0.3, 1]))
    q = {"mid": rng.choice([0, 0.5, 0.37]), "loud": rng.choice([0.9, 0.95])}.get(k, rng.choice([0.8, 0.9, 0.995, 1]))
    if k == "one":
        n = 1
    kinds = [rng.randrange(3) for _ in range(n)]
    level = sorted(rng.sample(range(1, 97), s))
    out.append("%d %d %d %d %s %s %s" % (b, d, n, s, w, eta, q))
    out.append(" ".join("%.3f" % (v / 100 + 0.002) for v in level))
    out.append(" ".join(str(rng.choice(kinds)) for _ in range(b)))
    size = 0.4 if k == "calm" else 1.0
    for c in kinds:
        out.append(" ".join([str(c)] + ["%.2f" % rng.uniform(-size, size) for _ in range(d)]))
    for i in range(s * b):
        loud = rng.choice([0.3, 1, 1, 1.5])
        out.append(" ".join("%.3f" % max(-5, min(5, rng.gauss(0, loud))) for _ in range(d)))
print("\n".join(out))
