import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    kk = k if kind in ("full", "twins") else rng.randint(1, k)
    m = n if kind == "full" else rng.randint(kk + 8, max(kk + 8, n))
    share = rng.choice([0.2, 0.5, 0.7])
    group = [1 if rng.random() < share else 0 for _ in range(m)]
    group[:4] = [0, 1, 0, 1]
    rng.shuffle(group)
    flat = rng.randrange(kk) if kind == "flat" else -1
    out.append("%d %d" % (m, kk))
    for g in group:
        base = rng.randint(50, 900)
        old = []
        for j in range(kk):
            if j == flat:
                old.append(40 + 25 * g)
            elif kind == "twins" or j == 0:
                old.append(max(0, base + rng.randint(-60, 60)))
            else:
                old.append(rng.randint(0, 30 if j % 2 else 1000))
        lift = 300 if kind == "big" else 25
        now = max(0, int(0.8 * base) + lift * g + rng.randint(-50, 50) + 2 * (old[-1] % 40))
        out.append(" ".join(map(str, [g, now] + old)))
print("\n".join(out))
