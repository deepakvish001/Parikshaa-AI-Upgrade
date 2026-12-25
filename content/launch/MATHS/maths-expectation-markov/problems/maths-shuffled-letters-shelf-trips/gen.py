import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    v = [rng.randint(1, 10**9)] * n
elif kind == "distinct":
    v = rng.sample(range(1, 10**9), n)
elif kind == "two":
    v = [rng.choice([1, 10**9]) for _ in range(n)]
elif kind == "few":
    v = [rng.randint(1, 3) for _ in range(n)]
elif kind == "big":
    v = [7] * (n - 1) + [8]
else:
    pool = [rng.randint(1, 10**9) for _ in range(max(1, n // 3))]
    v = [rng.choice(pool) for _ in range(n)]
rng.shuffle(v)
print(n)
print(*v)
