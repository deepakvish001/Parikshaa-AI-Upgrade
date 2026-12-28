import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, d, k, m, kind = A
out = [str(t)]


def vec(size):
    while True:
        v = [round(rng.gauss(0, 1) * size, 3) for _ in range(d)]
        if math.sqrt(sum(x * x for x in v)) > 0.05:
            return v


def length_of_mean(rows):
    unit = [[x / math.sqrt(sum(y * y for y in r)) for x in r] for r in rows]
    return math.sqrt(sum((sum(c) / len(rows)) ** 2 for c in zip(*unit)))


for _ in range(t):
    full = kind == "full"
    N, K, M = (n, k, m) if full else (rng.randint(1, n), rng.randint(1, k), rng.randint(1, m))
    s = rng.choice([-1.0, 0.0, 0.7, 2.5, 3.1])
    cap = rng.choice([5, 20, 100])
    if kind in ("hot", "full"):
        s, cap = round(rng.uniform(7, 10), 2), rng.choice([2000, 5000, 10000])
    kinds = 1 if kind == "same" else max(1, N // 2) if kind != "own" else N
    field = list(range(N)) if kind == "own" else [rng.randrange(kinds) for _ in range(N)]
    photos = [vec(rng.choice([0.5, 1, 30])) for _ in range(N)]
    captions = [[round(x * 2 + rng.gauss(0, 0.6), 3) for x in p] for p in photos]
    captions = [c if any(abs(x) > 0.05 for x in c) else vec(1) for c in captions]
    prompts = []
    for g in range(K):
        if kind == "twin" and prompts and rng.random() < 0.6:
            prompts.append([list(v) for v in rng.choice(prompts)])
            continue
        while True:
            group = [vec(rng.choice([0.3, 1, 200 if kind != "full" else 5])) for _ in range(M)]
            if length_of_mean(group) > 0.01:
                break
        prompts.append(group)
    out += ["%d %d %d %d" % (N, d, K, M), "%g %g" % (s, cap), " ".join(map(str, field))]
    out += [" ".join("%g" % x for x in v) for v in photos + captions + [v for g in prompts for v in g]]
print("\n".join(out))
