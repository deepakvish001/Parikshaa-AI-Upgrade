import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "equal":
    a = [rng.randint(1, 10**9)] * n
elif kind == "two":
    a = [rng.choice([2, 9]) for _ in range(n)]
elif kind == "few":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "sorted":
    a = sorted(rng.randint(1, 10**9) for _ in range(n))
elif kind == "reversed":
    a = sorted((rng.randint(1, 10**9) for _ in range(n)), reverse=True)
elif kind == "ends":
    a = [1 if i < n // 2 else 10**9 for i in range(n)]
    rng.shuffle(a)
elif kind == "outlier":
    a = [rng.randint(1, 5) for _ in range(n - 1)] + [10**9]
    rng.shuffle(a)
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n, k)
print(*a)
