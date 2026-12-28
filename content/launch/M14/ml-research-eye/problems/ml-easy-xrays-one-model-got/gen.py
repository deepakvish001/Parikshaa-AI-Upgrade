import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n0, c0, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = n0 if kind in ("full", "many") else rng.randint(2, n0)
    c = c0 if kind in ("full", "many") else rng.randint(1, c0)
    levels = {"full": 5, "many": 14, "flip": 3, "apart": 4}.get(kind, rng.choice([1, 2, 3]))
    big = kind == "many"
    names = [[rng.randint(0, 1000000000) if big else v for v in range(levels)] for _ in range(c)]
    edge = rng.uniform(-0.1, 0.2)
    out.append("%d %d" % (n, c))
    for i in range(n):
        v = [rng.randrange(levels) for _ in range(c)]
        hard = sum(v) / max(1, c * (levels - 1))
        if kind in ("full", "many", "flip"):
            m = 0 if rng.random() < 0.1 + 0.8 * hard else 1
        elif kind == "apart":
            m = 0 if v[0] % 2 == 0 or rng.random() < 0.05 else 1
        else:
            m = rng.randint(0, 1)
        if i < 2:
            m = i
        ok = rng.random() < 0.9 - 0.6 * hard + (edge if m == 0 else 0)
        out.append(" ".join(map(str, [m] + [names[j][v[j]] for j in range(c)] + [int(ok)])))
print("\n".join(out))
