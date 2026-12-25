import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
rows = []
if kind == "small":
    rows = [(rng.randint(1, 8), rng.randint(0, 4)) for _ in range(n)]
elif kind == "zero":
    rows = [(rng.randint(1, 9), rng.choice([0, 0, 1, 3])) for _ in range(n)]
elif kind == "same":
    rows = [(k, 2 * k) for k in (rng.randint(1, 4) for _ in range(n))]
elif kind == "random":
    rows = [(rng.randint(1, 10**6), rng.randint(0, 10**6)) for _ in range(n)]
elif kind == "big":
    rows = [(rng.randint(9 * 10**5, 10**6), rng.randint(9 * 10**5, 10**6)) for _ in range(n)]
elif kind == "rev":
    rows = [(10**6 - i, 1) for i in range(n)]
else:
    rows = [(i + 1, 0 if i % 2 else 10**6 - i) for i in range(n)]
    rows.reverse()
for row in rows:
    print(*row)
