import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
if kind in ("wide", "one"):
    ks = [25000] * m
elif kind == "tiny":
    ks = [rng.randint(1, 2) for _ in range(m)]
else:
    ks = [rng.randint(1, min(q, 8)) for _ in range(m)]
print(*ks)
forks = 0
level = 10 ** 9
for t in range(q):
    r = rng.randint(1, 100)
    if kind in ("wide", "one"):
        i = 1
        level -= rng.randint(1, 3)
        x = level if kind == "wide" else rng.randint(-10 ** 9, 10 ** 9)
        print(1, i, x)
        continue
    i = rng.randint(1, m)
    if r <= 75:
        if kind == "ends":
            x = rng.choice([-10 ** 9, 10 ** 9, 0])
        elif kind == "same":
            x = 5
        elif kind == "up":
            x = t
        else:
            x = rng.randint(-9, 9)
        print(1, i, x)
    elif r <= 85 or forks >= 10:
        print(2, i)
    else:
        forks += 1
        print(3, i, rng.randint(1, m))
