import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, dmax, kmax, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = dmax if kind == "full" else rng.randint(1, dmax)
    k = kmax if kind == "full" else rng.randint(1, kmax)
    dead = rng.randrange(k) if kind == "empty" and k > 1 else -1
    out.append("%d %d %d %.2f" % (m, d, k, rng.choice([0, 0.01, 0.5, 2, 10])))
    slope = [rng.randint(-3, 3) for _ in range(d)]
    for _ in range(m):
        if kind == "flat":
            s = rng.randint(-20, 20)
            row = [s * v + 1 for v in slope]
        else:
            row = [rng.uniform(-100, 100) if kind == "full" else rng.uniform(-9, 9) for _ in range(d)]
        out.append(" ".join("%.2f" % v for v in row))
    for _ in range(m):
        parts = [0] * k
        live = [j for j in range(k) if j != dead]
        if kind == "hard":
            parts[rng.choice(live)] = 100
        else:
            cuts = sorted(rng.randint(0, 100) for _ in range(len(live) - 1))
            for j, a, b in zip(live, [0] + cuts, cuts + [100]):
                parts[j] = b - a
        out.append(" ".join("%.2f" % (p / 100) for p in parts))
print("\n".join(out))
