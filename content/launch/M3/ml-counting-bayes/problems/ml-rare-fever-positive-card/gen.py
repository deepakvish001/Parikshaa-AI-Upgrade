import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    out.append(str(m))
    for _ in range(m):
        ill, hit, alarm = rng.random(), rng.random(), rng.random()
        if kind in ("full", "rare"):
            ill, hit, alarm = rng.random() ** 6 * 0.2, 0.7 + 0.3 * rng.random(), 0.1 * rng.random()
        if kind == "ends":
            ill, hit, alarm = (rng.choice([0, 0, 1, 1, v]) for v in (ill, hit, alarm))
        if kind == "always":
            hit, alarm = rng.choice([(1, 1), (1, alarm), (hit, 1)])
            ill = rng.choice([0, 1, ill])
        if kind == "useless":
            alarm = hit = round(hit, 5)
        d = rng.choice([1, 2, 5]) if kind != "full" else 5
        out.append("%.5f %.5f %.5f" % (round(ill, d), round(hit, d), round(alarm, d)))
print("\n".join(out))
