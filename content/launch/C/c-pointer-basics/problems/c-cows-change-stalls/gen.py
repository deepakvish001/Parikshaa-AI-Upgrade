import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "max":
    row = [rng.choice((-10**9, 10**9)) for _ in range(n)]
elif kind == "dup":
    row = [rng.randint(0, 2) for _ in range(n)]
elif kind == "up":
    row = list(range(1, n + 1))
else:
    row = [rng.randint(-10**9, 10**9) if kind == "big" else rng.randint(-20, 20) for _ in range(n)]
print(*row)
for _ in range(q):
    i = rng.randint(1, n)
    j = i if kind == "self" or (kind != "up" and rng.randint(1, 5) == 1) else rng.randint(1, n)
    print(i, j)
