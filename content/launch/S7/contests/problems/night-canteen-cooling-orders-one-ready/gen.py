import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
rows = []
for i in range(n):
    if kind == "small":
        v, d, t = rng.randint(1, 30), rng.randint(0, 4), rng.randint(1, 6)
    elif kind == "tight":
        t = rng.randint(1, 8)
        d = rng.randint(1, 5)
        v = d * t * rng.randint(1, 3) + rng.randint(1, 5)
    elif kind == "same":
        v, d, t = 20, 2, 3
    elif kind == "nodecay":
        v, d, t = rng.randint(1, 40), rng.choice([0, 0, 3]), rng.randint(1, 7)
    elif kind == "long":
        v, d, t = rng.randint(1, 50), rng.randint(0, 3), rng.randint(T // 2 + 1, min(T + 2, 4000))
    elif kind == "big":
        v, d, t = rng.randint(10**8, 10**9), rng.randint(0, 10**6), rng.randint(1, 60)
    elif kind == "rich":
        v, d, t = rng.randint(9 * 10**8, 10**9), rng.randint(0, 10), rng.randint(1, 8)
    elif kind == "steep":
        v, d, t = rng.randint(10**6, 10**7), rng.randint(10**3, 10**6), rng.randint(1, 30)
    elif kind == "mixed":
        t = rng.randint(1, 40)
        d = rng.randint(1, 1000)
        v = rng.randint(1, 10**7)
    else:
        t = rng.randint(1, 12)
        d = t * rng.randint(50, 150)
        v = rng.randint(10**6, 2 * 10**6)
    rows.append((v, d, t))
print(n, T)
for row in rows:
    print(*row)
