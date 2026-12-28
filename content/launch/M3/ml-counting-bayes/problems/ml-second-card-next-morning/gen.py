import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    prior = rng.choice([rng.uniform(0.0001, 0.02), rng.uniform(0.02, 0.98)])
    hit, wrong = rng.uniform(0.5, 0.9999), rng.uniform(0.0001, 0.5)
    if kind == "any":
        hit, wrong = rng.uniform(0.0001, 0.9999), rng.uniform(0.0001, 0.9999)
    if kind == "balance":
        hit = rng.randint(5500, 9500) / 10000
        wrong = 1 - hit
    cards, pos = [], []
    for _ in range(m):
        k = rng.randint(top // 2, top) if kind == "balance" else rng.randint(0, top)
        if kind == "balance":
            p = min(k, max(0, k // 2 + rng.randint(-2, 3)))
        elif kind == "sure":
            p = rng.choice([0, k])
        else:
            p = rng.randint(0, k)
        cards.append(k)
        pos.append(p)
    out += ["%d %.4f %.4f %.4f" % (m, prior, hit, wrong), " ".join(map(str, cards)), " ".join(map(str, pos))]
print("\n".join(out))
