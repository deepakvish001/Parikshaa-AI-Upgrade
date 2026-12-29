import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    count = n if n > 100 else rng.randint(1, n)
    ids = rng.sample(range(1, 10000), count)
    lost = {"unknown": 0.75, "chain": 0.6}.get(kind, 0.4)
    years = [1950, 1974, 2012] if n <= 100 else list(range(1940, 2000))
    who = {}
    for i in ids:
        who[i] = rng.choice(years)
    cards = [{"id": i, "born": None if rng.random() < lost else who[i]} for i in ids]
    matches = []
    if count > 1:
        want = rng.randint(0, min(3000, 2 * count)) if n <= 100 else min(3000, 3 * count)
        if kind == "chain":
            row = list(ids)
            rng.shuffle(row)
            matches = [[a, b, rng.randint(1, 100)] for a, b in zip(row, row[1:])]
        same = {}
        for i in ids:
            same.setdefault(who[i], []).append(i)
        while len(matches) < want:
            a = rng.choice(ids)
            b = rng.choice(same[who[a]]) if rng.random() < 0.6 else rng.choice(ids)
            if a == b:
                b = next(x for x in ids if x != a)
            matches.append([a, b, rng.randint(1, 100) if kind != "equal" else rng.choice([60, 80])])
        rng.shuffle(matches)
    apart = []
    if count > 1:
        for _ in range(rng.randint(0, count // 2) if kind != "apart" else rng.randint(1, count)):
            apart.append(rng.sample(ids, 2))
    print(json.dumps({"cards": cards, "matches": matches, "apart": apart[:500]}))
