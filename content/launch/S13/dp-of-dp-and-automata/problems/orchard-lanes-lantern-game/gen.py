import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, r, t, kind = A[1], A[2], A[3], A[4]
pool = [[j for j in range(1, 5) if s >> (j - 1) & 1] for s in range(16)]
if kind == "all":
    types = [[1, 2, 3, 4]] * t
elif kind == "nested":
    types = [[1, 2, 3, 4][:i % 5] for i in range(4, 4 + t)]
elif kind == "single":
    types = [[rng.randint(1, 4)] for _ in range(t)]
elif kind == "far":
    types = [rng.choice([[4], [3, 4], [2, 4], [1, 4], [2, 3, 4], []]) for _ in range(t)]
elif kind == "big":
    types = [[1, 2, 3, 4]] + [rng.choice([[1, 2, 3], [1, 2, 4], [2, 3, 4], [1, 3, 4], [1, 2, 3, 4]]) for _ in range(t - 1)]
elif kind == "empty":
    types = [[]] + [rng.choice(pool) for _ in range(t - 1)]
elif kind == "nothing":
    types = [[]] * t
else:
    types = [rng.choice(pool) for _ in range(t)]
print(n, r, t)
for jumps in types:
    print(len(jumps), *jumps)
