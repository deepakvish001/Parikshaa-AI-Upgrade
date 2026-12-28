import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    rows = m if kind == "full" else rng.randint(1, m)
    K = 8 if kind == "full" else rng.randint(2, 6)
    out.append("%d %d" % (rows, K))
    for _ in range(rows):
        style = kind if kind in ("calm", "sure", "wide") else rng.choice(["calm", "calm", "sure", "wide", "low", "tie"])
        reach, u = 3, rng.uniform(-3, 3)
        if style == "sure":
            u = rng.choice([rng.uniform(700, 1000), rng.uniform(30, 720), 1000])
            reach = rng.choice([0.01, 1, 3])
        elif style == "wide":
            reach, u = 1000, rng.uniform(-2, 8)
        elif style == "low":
            u = -rng.choice([rng.uniform(5, 40), rng.uniform(700, 1000)])
            reach = 1000
        z = [round(rng.uniform(-reach, reach), 3) for _ in range(K)]
        if style == "tie":
            z = [rng.choice([1.0, -1.0, 500.0]) for _ in range(K)]
            u = rng.choice([0.0, 5.0, 900.0])
        y = rng.randrange(K)
        if rng.random() < 0.4:
            y = z.index(max(z))
        elif rng.random() < 0.3:
            y = z.index(min(z))
        out.append(" ".join("%.3f" % v for v in z) + " %.3f %d" % (u, y))
print("\n".join(out))
