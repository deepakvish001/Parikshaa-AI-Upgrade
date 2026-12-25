import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, mm, kind = A[1], A[2], A[3]
words = ["Algebra", "Botany", "Comets", "Deserts", "Engines", "Fables", "Glaciers", "History"]
print(t)
for _ in range(t):
    m = mm if kind == "big" else rng.randint(1, mm)
    pool = rng.sample(range(1, 1000001 if kind == "big" else 3 * mm + 5), m + 2)
    have = {"none": [], "all": pool}.get(kind)
    if have is None:
        have = rng.sample(pool, rng.randint(0, len(pool)))
    have = have[:mm + 2]
    print(m, len(have))
    for s in rng.sample(range(1, 100000), m):
        print(s, rng.choice(pool[:2] if kind == "repeat" else pool))
    for k in have:
        print(k, rng.choice(words), rng.randint(1, 500))
