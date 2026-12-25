import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    up, down = rng.randint(0, 3), rng.randint(0, 3)
    rows = [(rng.randint(0, 8), rng.randint(1, 4), rng.randint(1, 4)) for _ in range(n)]
elif kind == "frozen":
    up, down = 0, 0
    rows = [(rng.randint(0, 20), rng.randint(1, 9), rng.randint(1, 9)) for _ in range(n)]
elif kind == "oneway":
    up, down = rng.choice([(0, 4), (4, 0), (1, 6), (6, 1)])
    rows = [(rng.randint(0, 20), rng.randint(1, 5), rng.randint(1, 5)) for _ in range(n)]
elif kind == "spike":
    up, down = rng.randint(1, 3), rng.randint(1, 3)
    rows = [(rng.choice([0, 0, 15]), rng.choice([1, 1000]), rng.choice([1, 1000])) for _ in range(n)]
elif kind == "waves":
    up, down = 2, 5
    rows = [(25 if i % 6 < 3 else 2, rng.randint(1, 3), rng.randint(1, 3)) for i in range(n)]
elif kind == "huge":
    up, down = 0, 0
    rows = [(0 if i < n // 2 else 10**6, 1000, 1000) for i in range(n)]
elif kind == "rise":
    up, down = 5, 7
    rows = [(10**6 * i // n, 1000, rng.randint(1, 1000)) for i in range(n)]
elif kind == "fall":
    up, down = 7, 5
    rows = [(10**6 - 10**6 * i // n, rng.randint(1, 1000), 1000) for i in range(n)]
elif kind == "free":
    up, down = 10**6, 10**6
    rows = [(rng.randint(0, 10**6), rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(n)]
else:
    up, down = rng.randint(100, 50000), rng.randint(100, 50000)
    rows = [(rng.randint(0, 10**6), rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(n)]
print(n, up, down)
for row in rows:
    print(*row)
