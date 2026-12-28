import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, T, k, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a = n if full else rng.randint(1, n)
    c = d if full else rng.randint(1, d)
    s = T if full else rng.randint(1, T)
    q = k if full else rng.randint(1, k)
    lam = round(rng.choice([0.001, 0.01, 0.1, 1, 10]) * rng.uniform(1, 1 if kind == "exact" else 1.9), 4)
    lam = min(10, max(0.001, lam))
    if kind == "small":
        lam = 0.001
    if kind == "heavy":
        lam = rng.randint(50000, 100000) / 10000
    out.append("%d %d %d %d %s" % (a, c, s, q, lam))
    hidden = [rng.gauss(0, 1) for _ in range(c)]
    for _ in range(a):
        x = [round(rng.uniform(-3, 3), 2) for _ in range(c)]
        if kind == "exact":
            x = [rng.choice([-1, 0, 1]) for _ in range(c)]
        if kind == "wide":
            x = [round(rng.uniform(-10, 10), 2) for _ in range(c)]
        y = 1 if sum(p * v for p, v in zip(hidden, x)) > 0 else -1
        if rng.random() < 0.1:
            y = -y
        out.append(" ".join(map(str, x + [y])))
    few = max(1, a // 4) if kind == "repeat" else a
    for _ in range(s):
        out.append(" ".join(str(rng.randrange(few)) for _ in range(q)))
print("\n".join(out))
