import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, M, p, q, kind = A[1], A[2], A[3], A[4], A[5]
print(n, M, p, q)
if kind == "same":
    a = [rng.randrange(M)] * n
elif kind == "two":
    u, v = rng.randrange(M), rng.randrange(M)
    a = [rng.choice([u, v]) for _ in range(n)]
elif kind == "wrap":
    s = max(1, M // 8)
    a = [(rng.randrange(-s, s + 1)) % M for _ in range(n)]
elif kind == "opposite":
    a = [(i % 2) * (M // 2) for i in range(n)]
elif kind == "spread":
    a = [i * M // n for i in range(n)]
elif kind == "ends":
    a = [rng.choice([0, M - 1]) for _ in range(n)]
elif kind == "split":
    u = rng.randrange(M)
    r = q * M // (p + q)
    a = [(u - rng.choice([0, r - 1, r, r + 1, M // 2])) % M for _ in range(n)]
else:
    a = [rng.randrange(M) for _ in range(n)]
print(*a)
