import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "equal":
    a = [rng.randint(1, 10**9)] * n
elif kind == "two":
    a = [rng.choice([3, 8]) for _ in range(n)]
elif kind == "distinct":
    a = rng.sample(range(1, 10**9 + 1), n)
elif kind == "sorted":
    a = sorted(rng.sample(range(1, 10**9 + 1), n))
elif kind == "few":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "one_top":
    a = [5] * (n - 1) + [10**9]
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n)
print(*a)
