import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, G, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    g = G if kind in ("full", "coarse") else rng.randint(1, G)
    m = n if kind in ("full", "coarse") else rng.randint(1, n)
    top = {"tie": 2, "mix": 9}.get(kind, 60)
    small = [rng.randint(1, max(1, top // 3)) for _ in range(g)]
    big = [rng.randint(1, top) if kind != "dear" else rng.randint(20, 60) for _ in range(g)]
    steps = {"tie": 2, "coarse": 40}.get(kind, 1000)
    hard = [rng.uniform(0.3, 1.0) for _ in range(g)]
    cols = [[], [], [], []]
    for _ in range(m):
        s = rng.randrange(g)
        c = rng.randint(0, steps) / steps
        cols[0].append(str(s))
        cols[1].append("%.3f" % c)
        cols[2].append(str(int(rng.random() < 0.2 + 0.75 * c * hard[s])))
        cols[3].append(str(int(rng.random() < (0.93 if m > 30 else 0.85))))
    target = rng.choice([0, 40, 50, 60, 70, 75, 80, 90, 100]) if m <= 30 else rng.randint(80, 90)
    out += ["%d %d %d" % (g, m, target), " ".join(map(str, small)), " ".join(map(str, big))]
    out += [" ".join(c) for c in cols]
print("\n".join(out))
