import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, mode = A[1], A[2], A[3]
if mode == "big":
    n = n - rng.randint(0, 1000)
print(n, q)
if mode == "top":
    print(*[rng.randint(1, min(n, 30)) for _ in range(q)])
elif mode == "big":
    print(*[rng.randint(1, min(n, 10 ** rng.randint(0, 15))) for _ in range(q)])
else:
    print(*[rng.randint(1, n) for _ in range(q)])
