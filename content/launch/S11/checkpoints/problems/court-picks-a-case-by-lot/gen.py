import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "ones":
    a = [1] * n
elif kind == "equal":
    a = [rng.randint(1, 4)] * n
elif kind == "two":
    a = [rng.choice([1, 4]) for _ in range(n)]
elif kind == "onebig":
    a = [1] * (n - 1) + [5]
    rng.shuffle(a)
elif kind == "rand":
    a = [rng.randint(1, 2000) for _ in range(n)]
elif kind == "max":
    a = [2000] * n
elif kind == "low":
    a = [rng.randint(1, 3) for _ in range(n)]
elif kind == "high":
    a = [rng.randint(1900, 2000) for _ in range(n)]
elif kind == "mixed":
    a = [1 if i % 2 else 2000 for i in range(n)]
elif kind == "distinct":
    a = [i % 2000 + 1 for i in range(n)]
    rng.shuffle(a)
print(n)
print(*a)
