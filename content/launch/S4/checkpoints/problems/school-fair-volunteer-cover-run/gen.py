import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, v, need_top = A[1], A[2], A[3], A[4]
kind = A[5] if len(A) > 5 else "random"
print(n, q, rng.randint(max(1, need_top // 2), need_top))
for _ in range(q):
    if kind == "wide":
        l, r = rng.randint(1, max(1, n // 100)), rng.randint(n - n // 100, n)
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
        l, r = min(a, b), max(a, b)
    print(l, r, rng.randint(1, v))
