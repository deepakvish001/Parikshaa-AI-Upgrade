import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    d = n if kind == "full" else rng.randint(1, n)
    lo = 0.1 if kind == "full" else round(rng.uniform(0.1, 4), 3)
    ratio = 1000 if kind == "full" else 1 if kind == "one" else 10 ** rng.uniform(0, 0.4 if kind == "near" else 1.4)
    hi = min(100.0, round(lo * ratio, 3))
    if kind == "wide":
        lo, hi = round(rng.uniform(0.1, 0.3), 3), round(rng.uniform(60, 100), 3)
    shrink = 1000000000 if kind == "full" else rng.choice([2, 3, 10, 57, 1000, 123456])
    pick = [min(hi, max(lo, round(rng.uniform(lo, hi), 3))) for _ in range(d)]
    if kind == "ends":
        pick = [rng.choice([lo, hi]) for _ in range(d)]
    if kind == "inside":
        mid = round((lo + hi) / 2, 3)
        pick = [min(hi, max(lo, mid))] * d
    go = [round(rng.uniform(-100, 100), 2) for _ in range(d)]
    if not any(go):
        go[0] = 1.0
    out += ["%d %.3f %.3f %d" % (d, lo, hi, shrink), " ".join("%.3f" % x for x in pick), " ".join("%.2f" % x for x in go)]
print("\n".join(out))
