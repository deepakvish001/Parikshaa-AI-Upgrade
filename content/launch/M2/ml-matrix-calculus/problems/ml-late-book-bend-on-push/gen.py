import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "seeded":
        out.append("%d %d %d 0.5 %d" % (n, d, k, seed))
        continue
    N, D, K = (n, d, k) if kind == "full" else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, k))
    lam = rng.choice([0, 0.1, 0.5, 2])
    out.append("%d %d %d %s 0" % (N, D, K, lam))
    out.append(" ".join(rng.choice(["-1", "1"]) for _ in range(N)))
    c = [rng.randint(0, 5) for _ in range(N)]
    c[rng.randrange(N)] += 1
    out.append(" ".join(map(str, c)))
    wide, top = (50, 100) if kind == "far" else (1, 3)
    if kind == "full":
        wide = 0.3
    out.append(" ".join("%.3f" % rng.uniform(-wide, wide) for _ in range(D)))
    out += [" ".join("%.2f" % rng.uniform(-top, top) for _ in range(D)) for _ in range(N + K)]
print("\n".join(out))
