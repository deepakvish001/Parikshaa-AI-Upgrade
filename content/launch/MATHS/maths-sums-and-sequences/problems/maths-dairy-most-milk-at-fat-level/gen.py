import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
small = n <= 40
top = 5 if small else 10**6
t = rng.randint(1, 99)
if kind == "random":
    cans = [(rng.randint(1, top), rng.randint(0, 100)) for _ in range(n)]
elif kind == "near":
    cans = [(rng.randint(1, top), min(100, max(0, t + rng.randint(-3, 3)))) for _ in range(n)]
elif kind == "rich":
    cans = [(rng.randint(1, top), rng.randint(t, 100)) for _ in range(n)]
elif kind == "poor":
    cans = [(rng.randint(1, top), rng.randint(0, t - 1)) for _ in range(n)]
elif kind == "exact":
    cans = [(rng.randint(1, top), rng.choice([t, t, 0])) for _ in range(n)]
elif kind == "bigsmall":
    cans = [(rng.randint(1, 3), rng.randint(t, 100)) if rng.randint(1, 2) == 1
            else (rng.choice([1, top]), rng.randint(0, t - 1)) for _ in range(n)]
elif kind == "full":
    t = rng.randint(0, 20)
    cans = [(10**6, rng.randint(50, 100)) for _ in range(n)]
elif kind == "mostrich":
    cans = [(10**6, 100) if i < n * 9 // 10 else (10**6, rng.randint(0, t - 1)) for i in range(n)]
    rng.shuffle(cans)
else:
    t = 100
    cans = [(10**6, 100) if i % 2 else (rng.randint(1, top), rng.randint(0, 99)) for i in range(n)]
print(n, t)
for amount, f in cans:
    print(amount, f)
