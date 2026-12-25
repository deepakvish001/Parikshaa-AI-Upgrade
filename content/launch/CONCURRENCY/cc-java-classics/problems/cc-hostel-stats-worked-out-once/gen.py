import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "far":
    pool = [65537 * x for x in rng.sample(range(1, 15000), 24)]
elif kind == "big":
    pool = [10**9 - x for x in rng.sample(range(0, 1000), 40)]
else:
    pool = rng.sample(range(1, 60), 20)
print(q)
for r in range(q):
    m = rng.randint(1, 8)
    if kind == "same":
        keys = [pool[r // 3]] * m
    elif kind == "full":
        m = 8
        keys = [65537 * (8 * r + i + 1) for i in range(8)]
    elif kind == "few":
        keys = [rng.choice(pool[:3]) for _ in range(m)]
    else:
        keys = [rng.choice(pool) for _ in range(m)]
    print(m, *keys)
