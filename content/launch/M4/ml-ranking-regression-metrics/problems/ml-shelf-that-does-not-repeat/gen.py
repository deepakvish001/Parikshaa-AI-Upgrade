import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, d, S, C, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "crowd")
    if full:
        mm, dd, ss, cc, kk = m, d, S, C, k
    else:
        mm, dd, ss = rng.randint(1, m), rng.randint(1, d), rng.randint(1, S)
        cc = rng.randint(1, min(C, mm))
        kk = rng.randint(1, min(k, cc))
    big = 1 if kind == "tie" else 9
    low = 0 if kind == "plus" else -big
    vec = [[rng.randint(low, big) for _ in range(dd)] for _ in range(mm)]
    if kind in ("copy", "crowd"):
        base = [[rng.randint(-3, 3) for _ in range(dd)] for _ in range(max(1, mm // 6))]
        vec = [[x * f for x in rng.choice(base)] for f in [rng.randint(1, 3) for _ in range(mm)]]
    lam = rng.choice([0, 1, 0.5]) if kind == "tie" else round(rng.uniform(0.2, 0.8), 2)
    step = rng.choice([1, 2, 4]) if kind in ("tie", "copy") else 100
    cands = [rng.sample(range(mm), cc) for _ in range(ss)]
    rel = [[round(rng.randint(0, step) / step, 2) for _ in range(cc)] for _ in range(ss)]
    out += ["%d %d %d %d %d" % (mm, dd, ss, cc, kk), "%.2f" % lam]
    out += [" ".join(map(str, v)) for v in vec] + [" ".join(map(str, v)) for v in cands]
    out += [" ".join("%.2f" % v for v in r) for r in rel]
print("\n".join(out))
