import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    kk = k if kind == "full" else rng.randint(1, k)
    mm = m if kind == "full" else rng.randint(1, m)
    weights = [rng.choice([1, 100]) if kind == "uneven" else rng.randint(1, 100) for _ in range(kk)]
    if kind == "apart":
        means = [rng.choice([0, 100]) for _ in range(kk)]
        sds = [10 for _ in range(kk)]
    else:
        means = [rng.randint(0, 1000) / 10 for _ in range(kk)]
        sds = [rng.randint(100, 500) / 10 for _ in range(kk)]
    if kind == "same":
        means, sds = [means[0]] * kk, [sds[0]] * kk
    qs = []
    for _ in range(mm):
        if kind == "tails":
            q = rng.randint(100, 1200)
            q = q if rng.random() < 0.5 else 1000000 - q
        else:
            q = rng.randint(100, 999900)
        qs.append(q)
    if kind == "mix" and mm > 1:
        qs[-1] = qs[0]
    out += ["%d %d" % (kk, mm), " ".join(map(str, weights)), " ".join("%.1f" % x for x in means), " ".join("%.1f" % x for x in sds), " ".join("%.6f" % (q / 1e6) for q in qs)]
print("\n".join(out))
