import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    rounds = 100 if kind == "full" else 0 if kind == "zero" else rng.randint(1, 100 if kind == "long" else 6)
    floor = rng.choice([0.01, 0.5, 2.0])
    c0, c1 = rng.uniform(200, 500), rng.uniform(500, 800)
    if kind == "close":
        c1 = c0 + rng.uniform(5, 40)
    if kind == "narrow":
        c0, c1, floor = rng.uniform(100, 300), rng.uniform(700, 900), 0.01
    s0, s1 = rng.uniform(10, 60), rng.uniform(10, 60)
    q = rng.choice([0.1, 0.3, 0.5, 0.8])
    xs, tags = [], []
    for i in range(m):
        c = i if i < 2 else int(rng.random() < q)
        x = rng.gauss(c1 if c else c0, s1 if c else s0)
        if kind == "same":
            x = 400 if rng.random() < 0.8 else 410
        if kind == "narrow":
            x = (c1 if c else c0) + rng.uniform(-0.1, 0.1) if i < 2 or rng.random() < 0.7 else rng.uniform(0, 1000)
        xs.append(round(max(0, min(1000, x)), 2))
        tags.append(c if i < 2 or rng.random() < (0.02 if kind == "full" else 0.3) else -1)
    order = list(range(m))
    rng.shuffle(order)
    out += ["%d %d %.2f" % (m, rounds, floor), " ".join("%.2f" % xs[i] for i in order), " ".join(str(tags[i]) for i in order)]
print("\n".join(out))
