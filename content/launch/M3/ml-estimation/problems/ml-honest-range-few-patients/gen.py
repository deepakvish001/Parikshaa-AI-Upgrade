import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, r, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = r if kind in ("full", "ends") else rng.randint(1, r)
    z = rng.choice([1.0, 1.28, 1.64, 1.96, 2.58, round(rng.uniform(0.1, 6), 2)])
    ks, ns = [], []
    for _ in range(m):
        if kind == "tiny":
            n = rng.randint(0, 5)
        elif kind == "big" or (kind == "full" and rng.random() < 0.3):
            n = int(10 ** rng.uniform(3, 9))
        else:
            n = rng.randint(0, 60)
        k = rng.randint(0, n)
        if kind == "ends" or (kind in ("big", "full") and rng.random() < 0.4):
            k = rng.choice([0, n, min(n, 1), max(0, n - 1), min(n, 7)])
        ks.append(k)
        ns.append(n)
    out += ["%d %.2f" % (m, z), " ".join(map(str, ks)), " ".join(map(str, ns))]
print("\n".join(out))
