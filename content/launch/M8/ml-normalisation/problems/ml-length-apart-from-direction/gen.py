import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, K, D = [(140, 140, 140), (200, 30, 200)][seed % 2]
    elif kind == "thin":
        N, K, D = rng.randint(1, size), rng.randint(1, size), 1
    else:
        N, K, D = (rng.randint(1, size) for _ in range(3))
    out.append("%d %d %d" % (N, K, D))
    knobs = [rng.uniform(-5, 5) for _ in range(K)]
    if kind == "signs":
        knobs = [rng.choice([-3, -1, 0, 0, 2]) for _ in range(K)]
    out.append(" ".join("%.2f" % a for a in knobs))
    for _ in range(K):
        wide = rng.choice([0.05, 1, 30]) if kind == "lengths" else rng.choice([1, 4])
        row = [rng.uniform(-1, 1) * wide for _ in range(D)]
        row[rng.randrange(D)] = rng.choice([-1, 1]) * wide
        out.append(" ".join("%.3f" % a for a in row))
    for _ in range(N):
        out.append(" ".join("%.2f" % rng.uniform(-6, 6) for _ in range(D)))
    for _ in range(N):
        out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(K)))
print("\n".join(out))
