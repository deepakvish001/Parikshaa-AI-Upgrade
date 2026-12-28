import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, people, tools, f, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    big = kind == "full"
    a = people if big else rng.randint(1, people)
    b = tools if big else rng.randint(1, tools)
    g = f if big else rng.randint(1, f)
    want = m if big else rng.randint(1, min(m, a * b))
    top = 1 if kind == "once" else 50 if kind == "heavy" else 6
    pairs = set()
    if a * b <= 4000:
        pairs = set(rng.sample([(u, i) for u in range(a) for i in range(b)], min(want, a * b)))
    else:
        for _ in range(want):
            pairs.add((rng.randint(0, a - 1), min(b - 1, int(b * rng.random() ** 2))))
    alpha = 0 if kind == "flat" else 40 if kind == "heavy" else rng.choice([0.5, 1, 2, 10])
    lam = rng.choice([0.5, 1, 3]) if kind != "heavy" else rng.choice([0.1, 100])
    pairs = list(pairs)
    pairs.sort()
    rng.shuffle(pairs)
    out.append("%d %d %d %d %s %s %d" % (a, b, g, len(pairs), alpha, lam, 2 if big else rng.randint(1, 3)))
    out += ["%d %d %d" % (u, i, rng.randint(1, top)) for u, i in pairs]
    out += [" ".join("%.3f" % rng.uniform(-1, 1.5) for _ in range(g)) for _ in range(b)]
print("\n".join(out))
