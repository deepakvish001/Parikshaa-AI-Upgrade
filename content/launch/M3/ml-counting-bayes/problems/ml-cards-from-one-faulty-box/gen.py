import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    prior = rng.choice([rng.uniform(0.0001, 0.05), rng.uniform(0.05, 0.95)])
    hit, wrong = rng.uniform(0.5, 0.9999), rng.uniform(0.0001, 0.5)
    bad = rng.choice([rng.uniform(0.0001, 0.05), rng.uniform(0.05, 0.9)])
    stuck = rng.choice([0.0, 1.0, rng.random()])
    if kind == "dry":
        bad = 0.0
    if kind == "any":
        hit, wrong, stuck = rng.uniform(0.0001, 0.9999), rng.uniform(0.0001, 0.9999), rng.random()
    if kind == "balance":
        hit = rng.randint(5500, 9000) / 10000
        wrong = 1 - hit
        stuck = 0.5 + rng.randint(-2, 2) / 10000
        bad = 0.0001
    cards, pos = [], []
    for _ in range(m):
        k = rng.randint(top // 2, top) if kind == "balance" else rng.randint(0, top)
        if kind == "balance":
            p = rng.choice([k // 2, k // 2 + 1, max(0, k // 2 - 1), int(k * hit), int(k * wrong)])
        elif kind == "all" or rng.random() < 0.3:
            p = k if stuck > 0.5 else 0
        else:
            p = rng.randint(0, k)
        cards.append(k)
        pos.append(p)
    out += ["%d %.4f %.4f %.4f %.4f %.4f" % (m, prior, hit, wrong, bad, stuck), " ".join(map(str, cards)), " ".join(map(str, pos))]
print("\n".join(out))
