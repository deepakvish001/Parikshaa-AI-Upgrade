import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, p, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "same":
    a = [5] * n
elif kind == "distinct":
    a = [10**9 - i for i in range(n)]
elif kind == "few":
    a = [rng.randint(1, 2) for _ in range(n)]
elif kind == "pairs":
    a = []
    for i in range(n):
        a.append(i // 2 + 1)
elif kind == "cycle":
    t = rng.randint(2, max(2, n // 3))
    a = [i % t + 1 for i in range(n)]
elif kind == "triples":
    a = [rng.randint(1, max(1, n // 3)) for _ in range(n)]
elif kind == "mirror":
    half = [rng.randint(1, max(1, n // 2)) for _ in range((n + 1) // 2)]
    a = (half + half[::-1])[:n]
else:
    a = [rng.randint(1, 10**9) if rng.random() < 0.3 else rng.randint(1, 30) for _ in range(n)]
print(n, k, p)
print(*a)
