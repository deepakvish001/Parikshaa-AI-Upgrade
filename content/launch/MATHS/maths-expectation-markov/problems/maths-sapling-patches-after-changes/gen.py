import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "full":
    p = [100] * n
elif kind == "zero":
    p = [0] * n
elif kind == "ends":
    p = [rng.choice([0, 100]) for _ in range(n)]
elif kind == "half":
    p = [50] * n
else:
    p = [rng.randint(0, 100) for _ in range(n)]
print(n, q)
print(*p)
for k in range(q):
    if kind == "onepit":
        i = (n + 1) // 2
    elif kind == "last":
        i = n
    elif kind == "alt":
        i = k % n + 1
    else:
        i = rng.randint(1, n)
    x = rng.choice([0, 100]) if kind in ("ends", "full", "zero") else rng.randint(0, 100)
    print(i, x)
