import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 20 if n <= 100 else 10**7
bold = [rng.randint(0, V) for _ in range(n)]
sure = [rng.randint(0, x) for x in bold]
m, k = rng.randint(0, n), rng.randint(0, n)
if kind == "close":
    sure = [max(0, x - rng.randint(0, 2)) for x in bold]
    k = max(1, n // 3)
    m = max(1, n // 3)
elif kind == "nom":
    m = 0
elif kind == "nok":
    k = 0
elif kind == "allk":
    k = n
elif kind == "bait":
    bold = [V if i < n // 2 else rng.randint(V // 3, V // 2) for i in range(n)]
    sure = [rng.randint(0, V // 8) if i < n // 2 else x for i, x in enumerate(bold)]
    m = rng.randint(1, max(1, n // 2))
    k = max(1, n // 3)
elif kind == "same":
    bold = [V] * n
    sure = [rng.randint(V // 3, V // 2)] * n
    m, k = rng.randint(0, n), rng.randint(0, n)
elif kind == "mid":
    m = n // 2
    k = n // 4 or 1
    sure = [rng.randint(x // 2, x) for x in bold]
print(n, m, k)
for x, y in zip(bold, sure):
    print(x, y)
