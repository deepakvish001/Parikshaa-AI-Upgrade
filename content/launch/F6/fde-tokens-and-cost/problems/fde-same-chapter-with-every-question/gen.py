import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    names = ["date", "rules", "pupil", "chapter", "tone"]
    k = rng.randint(1, 5) if kind != "full" else 5
    parts = names[:k]
    rng.shuffle(parts)
    many = {"date": 30, "rules": rng.choice([1, 2]), "pupil": rng.randint(2, 6), "chapter": rng.choice([1, 2, 3]), "tone": 2}
    unit = rng.choice([1, 100])
    sizes = {}
    at, calls = rng.randint(0, 100), []
    ttl = rng.choice([0, 60, 300, 100000])
    for i in range(rng.randint(0 if n < 20 else n // 2, n)):
        at += rng.choice([0, 1, 30, 60, 60, 299, 300, 301] if kind != "gaps" else [0, max(0, ttl - 1), ttl, ttl + 1, ttl // 2])
        row = {}
        for p in parts:
            v = i // 2 if p == "date" else rng.randrange(many[p])
            if p == "tone" and "pupil" in row:
                v = int(row["pupil"][0][1:]) % 2
            v = p[0] + str(v)
            if (p, v) not in sizes:
                sizes[(p, v)] = unit * rng.choice([1, 2, 5, 9, 30] if p != "date" else [1])
            row[p] = [v, sizes[(p, v)]]
        calls.append({"at": min(at, 10 ** 6), "parts": row, "question": rng.randint(1, 50)})
    least = rng.choice([0, 0, 3 * unit, 10 * unit, 31 * unit]) if kind != "least" else rng.choice([5, 10, 14, 32]) * unit
    price, cached = rng.choice([(10, 1), (10, 1), (25000, 2500), (8000, 0), (10, 10), (10, 5)])
    print(json.dumps({"parts": parts, "calls": calls, "ttl": ttl, "least": least, "price": price, "cached_price": cached}))
