import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, l, v, kind = A[1], A[2], A[3], A[4]
offices = ["agra", "bhuj", "kota", "puri"]
print(t)
for _ in range(t):
    big = kind in ("big", "one")
    nl = l if big else rng.randint(1, l)
    nv = v if big else rng.randint(1, v)
    pool = ["kota"] if kind == "one" else offices
    top = 1000000 if kind == "big" else (20 if nl < 50 else 5000)
    limit = rng.choice([0, 0, 1]) if kind == "tight" else rng.randint(0, top if kind != "one" else 40)
    print(nl, nv, limit)
    for i in rng.sample(range(1, 100000), nl):
        print(i, rng.choice(pool), rng.randint(0, top))
    used = set()
    for i in range(nv):
        while True:
            key = (rng.choice(pool), rng.randint(0, max(top, 3 * nv)))
            if key not in used:
                break
        used.add(key)
        print(rng.randint(1, 100000), key[0], key[1])
