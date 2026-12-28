import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    n = T if kind == "full" else rng.randint(1, T)
    m = d if kind == "full" else rng.randint(1, d)
    lr = rng.choice([0.01, 0.1, 0.5])
    mix = rng.choice([0, 0.3, 0.5, 0.7]) if kind == "turny" else rng.choice([0.5, 0.8, 0.9, 0.95])
    hold = rng.choice([0.5, 0.9, 0.99])
    decay = 0 if kind == "nodecay" else rng.choice([0, 0.01, 0.1, 0.5])
    if kind == "decay":
        decay = rng.choice([0.1, 0.5, 1])
    size = [rng.choice([0.01, 1, 100]) for _ in range(m)]
    lean = [rng.choice([-0.5, 0, 0.5]) for _ in range(m)]
    asleep = [rng.random() < (0.5 if kind == "zeros" else 0.1) for _ in range(m)]
    memory = [0.0] * m
    out.append("%d %d %g %g %g %g" % (n, m, lr, mix, hold, decay))
    out.append(" ".join("%.3f" % rng.uniform(-10, 10) for _ in range(m)))
    for _ in range(n):
        row = []
        for i in range(m):
            g = 0.0
            if not asleep[i] and not (kind == "zeros" and rng.random() < 0.4):
                g = round(size[i] * max(-1, min(1, rng.uniform(-1, 1) + lean[i])), 3)
            while abs(mix * memory[i] + (1 - mix) * g) <= 1e-8 and not (g == 0 and (mix == 0 or memory[i] == 0)):
                g = round(g + 0.001, 3) if g < 99 else round(g - 0.001, 3)
            memory[i] = hold * memory[i] + (1 - hold) * g
            row.append("%.3f" % g)
        out.append(" ".join(row))
print("\n".join(out))
