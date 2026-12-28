import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, D = rng.choice([(100, 200), (2000, 10), (10, 2000)]) if t == 1 else (20, 40)
    else:
        N, D = rng.randint(1, n), rng.randint(1, n)
        if kind == "square":
            D = N
    out.append("%d %d" % (N, D))
    for _ in range(N):
        which = rng.randint(0, 2)
        share = round(rng.uniform(0.0002, 0.9998), 4)
        if kind == "ends" or (kind == "full" and rng.random() < 0.05):
            share = rng.choice([0, 1, 1e-9, 1 - 1e-9, 0.0001, 0.9999])
        if kind == "low":
            which, share = 0, rng.choice([0, 1e-8, 0.0001, 0.0002, 0.001])
        a, b = share ** 0.5, (1 - share) ** 0.5
        clean = [round(rng.uniform(-1, 1), 3) for _ in range(D)]
        noise = [round(max(-4, min(4, rng.gauss(0, 1))), 3) for _ in range(D)]
        x = [a * c + b * e for c, e in zip(clean, noise)]
        given = [noise, clean, [a * e - b * c for c, e in zip(clean, noise)]][which]
        # a network's answer is never exact
        given = [g + rng.gauss(0, 0.05) for g in given]
        out += ["%d %.9f" % (which, share), " ".join("%.4f" % g for g in given), " ".join("%.4f" % v for v in x)]
print("\n".join(out))
