import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
names = ["gauri", "kali", "lali", "moti", "rani", "sona"]
print(t)
for _ in range(t):
    m = n if kind in ("big", "long") else rng.randint(1, n)
    pool = 1 if kind in ("one", "long") else 3 if kind != "big" else 6
    span = m if kind in ("dense", "long", "one") else m // 2 + 2 if kind == "big" else 2 * m
    used = set()
    rows = []
    while len(rows) < m:
        h = names[rng.randrange(pool)]
        d = rng.randint(1, span)
        if (h, d) in used:
            if len(used) >= pool * span:
                break
            continue
        used.add((h, d))
        e = 0 if rng.randrange(100) < {"zero": 100, "long": 0, "dense": 25, "big": 10}.get(kind, 30) else rng.randint(1, 3)
        rows.append((h, d, e))
    print(len(rows))
    for r in rows:
        print(*r)
