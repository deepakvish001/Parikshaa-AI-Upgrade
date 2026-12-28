import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "blocks")
    m = n if big else rng.randint(2, n)
    k = q if big else rng.randint(1, q)
    top = 5000 if big else rng.choice([3, 10, 40])
    tokens = [rng.randint(1, top) for _ in range(m)]
    link = [-1] * m
    waiting = []
    chance = {"plain": 0.0, "full": 0.4, "blocks": 0.3}.get(kind, 0.6)
    for i in range(1, m):
        if waiting and (rng.random() < (0.1 if kind == "blocks" and i % 500 else 0.7) or len(waiting) >= m - i):
            link[i] = waiting.pop(rng.randrange(len(waiting)))
        elif rng.random() < chance and m - i > len(waiting) + 1:
            waiting += [i] * rng.randint(1, min(3, m - i - len(waiting) - 1))
    last = {}
    for i in range(m):
        if link[i] >= 0:
            last[link[i]] = i
    ends, far = [], 0
    for p in range(1, m + 1):
        if p >= 2 and far < p:
            ends.append(p)
        if p < m:
            far = max(far, last.get(p, 0))
    moments = [rng.choice(ends) for _ in range(k)]
    total = sum(tokens)
    if big:
        budget = total // 2 if kind == "full" else total // 3
        head, shrink = 400, 7
    elif kind == "tight":
        budget, head, shrink = rng.randint(1, max(2, total // 2)), rng.randint(0, 3), rng.randint(2, 9)
    else:
        budget, head, shrink = rng.randint(max(1, total // 3), total), rng.randint(0, 6), rng.randint(1, 6)
    out += ["%d %d %d %d %d" % (m, k, budget, head, shrink), " ".join(map(str, tokens)), " ".join(map(str, link)), " ".join(map(str, moments))]
print("\n".join(out))
