import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = n
L = rng.randint(1, 5) if kind in ("small", "fewban", "manyban") else 20
if kind == "small":
    m = rng.randint(1, n)
    banned = []
elif kind == "fewban":
    banned = rng.sample(range(1, m + 1), rng.randint(0, m // 3))
elif kind == "manyban":
    banned = rng.sample(range(1, m + 1), rng.randint(m // 2, m))
elif kind == "evens":
    banned = list(range(1, m + 1, 2))
elif kind == "noone":
    banned = [1]
elif kind == "rand":
    banned = rng.sample(range(1, m + 1), rng.randint(0, m // 10))
    L = rng.randint(15, 20)
else:
    banned = []
print(m, L, len(banned))
if banned:
    print(*banned)
