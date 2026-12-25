import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 12 if n <= 100 else 10**7
boats = [(rng.randint(1, V), rng.randint(1, V)) for _ in range(n)]
h = rng.randint(1, max(1, V // 4))
budget = rng.randint(1, V + h * n)
if kind == "split":
    boats = [(rng.randint(1, V // 4), rng.randint(3 * V // 4, V)) if i % 2 else (rng.randint(3 * V // 4, V), rng.randint(1, V // 4)) for i in range(n)]
    h = 1
    budget = V // 2 + n + rng.randint(0, V // 4)
elif kind == "same":
    boats = [(boats[0][0], boats[0][1])] * n
elif kind == "diag":
    boats = [(a, max(1, V + 1 - a)) for a, _ in boats]
    h = 1
    budget = V + n // 2
elif kind == "rich":
    budget = 10**12
elif kind == "poor":
    budget = max(1, h - 1)
elif kind == "ties":
    boats = [(rng.choice([1, V // 2, V]), rng.choice([1, V // 2, V])) for _ in range(n)]
    h = 1
elif kind == "tight":
    budget = V + 1 + h * n
print(n, h, budget)
for a, b in boats:
    print(a, b)
