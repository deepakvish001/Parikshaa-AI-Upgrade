import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, b, k, kind = A[1], A[2], A[3], A[4]
full = (1 << b) - 1
if kind == "full":
    c = [full] * n
elif kind == "zero":
    c = [0] * n
    for _ in range(max(1, n // 50)):
        c[rng.randrange(n)] = full
elif kind == "single":
    c = [1 << rng.randrange(b) for _ in range(n)]
elif kind == "cycle":
    c = [1 << (i % b) for i in range(n)]
elif kind == "missing":
    c = [rng.randrange(full + 1) & ~1 for _ in range(n)]
elif kind == "sparse":
    c = [rng.choice([0, 0, 0, 1 << rng.randrange(b)]) for _ in range(n)]
elif kind == "ends":
    c = [0] * n
    c[0] = full & 0x15555555
    c[-1] = full & ~0x15555555
else:
    c = [rng.randrange(full + 1) for _ in range(n)]
print(n, b, k)
print(*c)
