import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    r = rng.randint(0, 3)
    days = [(rng.randint(0, 20), rng.randint(0, 9), rng.randint(0, 9)) for _ in range(n)]
elif kind == "flat":
    r = 0
    days = [(rng.randint(0, 30), 4, 4) for _ in range(n)]
elif kind == "stove":
    r = rng.randint(1, 4)
    days = [(rng.choice([0, 40, 80]), rng.randint(20, 100), rng.randint(0, 30)) for _ in range(n)]
elif kind == "large":
    r = rng.randint(0, 1)
    days = [(rng.randint(0, 10**6), rng.randint(0, 100), rng.randint(0, 100)) for _ in range(n)]
elif kind == "top":
    r = 0
    days = [(10**6 - rng.randint(0, 9), 100, rng.randint(0, 1)) for _ in range(n)]
elif kind == "middle":
    r = rng.randint(1, 3)
    days = [(rng.choice([0, 10**6]), 100, 0) for _ in range(n)]
else:
    r = 1000
    days = [(10**6, 100, 100) for _ in range(n)]
print(n, r)
for day in days:
    print(*day)
