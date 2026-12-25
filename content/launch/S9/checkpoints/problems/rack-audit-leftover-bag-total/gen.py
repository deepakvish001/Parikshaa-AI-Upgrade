import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
if kind == "same":
    v = rng.randint(1, top)
    a = [v] * n
elif kind == "alternate":
    a = [2 * rng.randint(1, top // 2) - (i % 2) for i in range(n)]
elif kind == "blocks":
    a = []
    p = 0
    while len(a) < n:
        p ^= 1
        for _ in range(rng.randint(1, max(1, n // 3))):
            a.append(2 * rng.randint(1, top // 2) - p)
    a = a[:n]
elif kind == "halves":
    a = [2 * rng.randint(1, top // 2) - (i % 2 if i < n // 2 else (i + 1) % 2) for i in range(n)]
elif kind == "pairs":
    a = [2 * rng.randint(1, top // 2) - ((i // 2) % 2) for i in range(n)]
else:
    a = [rng.randint(1, top) for _ in range(n)]
print(n)
print(*a)
