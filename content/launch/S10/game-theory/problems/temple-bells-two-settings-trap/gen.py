import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**18
rows = []
if kind == "tiny":
    rows = [(rng.randint(0, 3), rng.randint(0, 3)) for _ in range(n)]
elif kind == "small":
    rows = [(rng.randint(0, 15), rng.randint(0, 15)) for _ in range(n)]
elif kind == "solvable":
    rows = [(rng.randint(0, 31), rng.randint(0, 31)) for _ in range(n - 1)]
    t = 0
    for a, b in rows:
        t ^= rng.choice([a, b])
    rows.append((t, rng.randint(0, 31)) if rng.random() < 0.5 else (rng.randint(0, 31), t))
elif kind == "equal":
    half = [rng.randint(0, 7) for _ in range(n)]
    rows = [(x, x) for x in half]
    if n % 2 == 0:
        for i in range(0, n, 2):
            rows[i + 1] = rows[i]
elif kind == "huge":
    rows = [(rng.randint(0, top), rng.randint(0, top)) for _ in range(n)]
elif kind == "late":
    base = rng.randint(1, top)
    rows = [(5 << 40, 5 << 40)] * (n - 62)
    rows += [(rng.randint(0, top), rng.randint(0, top)) for _ in range(62)]
elif kind == "same":
    x = rng.randint(1, top)
    y = rng.randint(1, top)
    rows = [(x, y)] * n
elif kind == "none":
    rows = [(rng.randrange(0, top // 2) * 2, rng.randrange(0, top // 2) * 2) for _ in range(n - 1)]
    rows.append((1, 3))
print(n)
for a, b in rows:
    print(a, b)
