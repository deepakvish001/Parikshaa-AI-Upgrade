import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, m, kind = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
if kind == "few":
    pool = [rng.randint(0, full) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "same":
    a = [rng.randint(0, full)] * n
elif kind == "nested":
    a = [(1 << rng.randint(0, m)) - 1 for _ in range(n)]
elif kind == "core":
    core = rng.randint(0, full)
    a = [core | rng.randint(0, full) for _ in range(n)]
elif kind == "ends":
    a = [rng.choice([0, full]) for _ in range(n)]
else:
    a = [rng.randint(0, full) for _ in range(n)]
orders = []
for i in range(q):
    r = rng.random()
    if kind == "wide":
        x = 0 if i % 3 else rng.choice([0, 1])
        y = full if i % 3 else full ^ rng.choice([0, 1 << rng.randrange(m)])
        y |= x
    elif r < 0.55:
        picked = [rng.choice(a) for _ in range(rng.randint(1, 4))]
        x, y = full, 0
        for v in picked:
            x &= v
            y |= v
    elif r < 0.8:
        y = rng.randint(0, full)
        x = y & rng.randint(0, full)
    elif r < 0.9:
        x, y = 0, full
    else:
        x, y = rng.randint(0, full), rng.randint(0, full)
    orders.append((x, y))
print(n, q, m)
print(*a)
for x, y in orders:
    print(x, y)
