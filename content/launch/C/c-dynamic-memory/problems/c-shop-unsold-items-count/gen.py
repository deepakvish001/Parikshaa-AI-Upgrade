import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, m, kind = A[1], A[2], A[3], A[4]
print(t)
for i in range(t):
    n = hi if kind in ("big", "quiet") else rng.randint(1, hi)
    q = 0 if kind == "quiet" else m if kind == "big" else rng.randint(0, m)
    if kind == "zero" and i % 2 == 0:
        n = q = 0
    s = [rng.randint(1, n) for _ in range(q)] if n else []
    if kind == "tie" and n:
        s = [1 + (j % n) for j in range(len(s))]
    print(n, len(s), *s)
