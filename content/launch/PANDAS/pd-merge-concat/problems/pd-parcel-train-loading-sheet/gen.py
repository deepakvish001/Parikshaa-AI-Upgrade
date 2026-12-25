import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, p, r, kind = A[1], A[2], A[3], A[4]
names = ["agra", "bhuj", "kota", "puri", "salem", "surat", "rewa", "gaya"]
if kind == "many":
    names = ["c" + chr(97 + i // 26) + chr(97 + i % 26) for i in range(200)]
if kind == "one":
    names = ["kota"]
print(t)
for _ in range(t):
    a = p if kind in ("many", "one") else rng.randint(1, p)
    b = r if kind in ("many", "one") else rng.randint(1, r)
    print(a, b)
    ids = rng.sample(range(1, 100000), a)
    for i in ids:
        city = rng.choice(names[:len(names) // 2 + 1] if kind == "apart" else names)
        print(i, city, rng.randint(1, 1000))
    pool = names[len(names) // 2:] if kind == "apart" else names
    rows = []
    for _ in range(b):
        if rows and rng.random() < (0.6 if kind == "repeat" else 0.2):
            rows.append(rng.choice(rows))
        else:
            rows.append((rng.randint(1, 6 if b < 20 else 500), rng.choice(pool)))
    for tr, city in rows:
        print(tr, city)
