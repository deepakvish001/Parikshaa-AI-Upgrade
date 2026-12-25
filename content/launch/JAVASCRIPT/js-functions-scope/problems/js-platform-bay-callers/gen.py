import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "same":
    r = rng.randint(1, 100000)
    print(*[r] * n)
elif kind == "big":
    print(*[rng.randint(99990, 100000) for _ in range(n)])
else:
    print(*[rng.randint(1, 9 if kind == "few" else 100000) for _ in range(n)])
if kind == "last":
    print(*[n] * q)
elif kind == "first":
    print(*[1] * q)
elif kind == "down":
    print(*[n - (j % n) for j in range(q)])
else:
    print(*[rng.randint(1, n) for _ in range(q)])
