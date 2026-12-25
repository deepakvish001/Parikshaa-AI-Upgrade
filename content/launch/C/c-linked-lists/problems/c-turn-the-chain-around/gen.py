import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "mix":
    n = rng.randint(1, n)
    k = rng.randint(1, k)
big = 10**9
if kind == "same":
    v = [7] * n
elif kind == "huge":
    v = [rng.choice([-big, big]) for _ in range(n)]
else:
    v = [rng.randint(-9, 9) for _ in range(n)]
print(n, k)
print(*v)
