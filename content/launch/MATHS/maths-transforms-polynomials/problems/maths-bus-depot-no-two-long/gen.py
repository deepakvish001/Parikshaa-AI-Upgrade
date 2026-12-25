import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, kind = A[1], A[2], A[3]
M = 998244353
if kind == "zeros":
    a = [0] * n
elif kind == "ones":
    a = [1] * n
elif kind == "max":
    a = [M - 1] * n
elif kind == "small":
    a = [rng.randint(0, 3) for _ in range(n)]
elif kind == "sparse":
    a = [rng.choice([0, 0, 0, rng.randint(1, M - 1)]) for _ in range(n)]
elif kind == "longonly":
    a = [0 if i + 1 <= t else rng.randint(1, M - 1) for i in range(n)]
elif kind == "shortonly":
    a = [rng.randint(1, M - 1) if i + 1 <= t else 0 for i in range(n)]
elif kind == "edge":
    a = [rng.randint(1, M - 1) if i + 1 in (t, t + 1, 1) else 0 for i in range(n)]
else:
    a = [rng.randint(0, M - 1) for _ in range(n)]
print(n, t)
print(*a)
