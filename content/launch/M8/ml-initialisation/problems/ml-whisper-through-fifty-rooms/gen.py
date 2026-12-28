import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, L, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = L if kind[:4] == "full" else rng.randint(1, L)
    top = 4096 if kind[:4] == "full" else rng.choice([3, 20, 600])
    w = [rng.randint(1, top) for _ in range(m + 1)]
    if kind == "bottle":
        w = [rng.choice([1, 2, 500]) for _ in range(m + 1)]
    pull = {"fullquiet": 0.3, "fullloud": 6.0, "full": 1.6}.get(kind) or rng.choice([0.05, 0.5, 1, 2, 4, 30])
    v = [min(100, max(0.000001, pull * rng.uniform(0.7, 1.3) / w[i])) for i in range(m)]
    odds = rng.choice([0, 0.5, 1]) if kind[:4] != "full" else 0.8
    out += [str(m), " ".join(map(str, w)), " ".join("%.6f" % x for x in v), "".join("R" if rng.random() < odds else "N" for _ in range(m))]
print("\n".join(out))
