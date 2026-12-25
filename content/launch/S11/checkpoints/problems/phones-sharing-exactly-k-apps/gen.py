import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, k = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
if kind == "same":
    x = rng.randint(0, full)
    phones = [x] * n
elif kind == "full":
    phones = [full] * n
elif kind == "empty":
    phones = [0] * n
elif kind == "dense":
    phones = [full & ~(1 << rng.randrange(m)) & ~(1 << rng.randrange(m)) for _ in range(n)]
elif kind == "sparse":
    phones = [(1 << rng.randrange(m)) | (1 << rng.randrange(m)) for _ in range(n)]
elif kind == "few":
    pool = [rng.randint(0, full) for _ in range(3)]
    phones = [rng.choice(pool) for _ in range(n)]
elif kind == "halves":
    low = (1 << (m // 2)) - 1
    phones = [low if i % 2 else full ^ low for i in range(n)]
else:
    phones = [rng.randint(0, full) for _ in range(n)]
print(n, m, k)
print(*phones)
