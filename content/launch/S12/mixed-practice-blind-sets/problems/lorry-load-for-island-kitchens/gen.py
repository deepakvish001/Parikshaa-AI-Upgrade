import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1
if kind == "random":
    c = arr(n, 0, full)
    need = [rng.randint(1, max(1, n // (m + 1))) for _ in range(m)]
elif kind == "single":
    c = [1 << rng.randrange(m) for _ in range(n)]
    need = [rng.randint(1, max(1, n // (2 * m))) for _ in range(m)]
elif kind == "flex":
    c = [rng.choice([full, 1, 1, 0]) for _ in range(n)]
    need = [rng.randint(1, max(1, n // (3 * m))) for _ in range(m)]
elif kind == "pairs":
    pool = [mk for mk in range(1, full + 1) if bin(mk).count("1") == 2] or [full]
    c = [rng.choice(pool + [0, 0]) for _ in range(n)]
    need = [rng.randint(1, max(1, n // (2 * m))) for _ in range(m)]
elif kind == "tight":
    c = arr(n, 1, full)
    need = [max(1, n // m)] * m
elif kind == "no":
    c = arr(n, 0, full >> 1)
    need = [1] * m
elif kind == "over":
    c = [full] * n
    need = [n // m + 1] * m
elif kind == "ends":
    c = [0] * n
    for j in range(m):
        c[j] = 1 << j
        c[n - 1 - j] = 1 << j
    need = [2] * m
elif kind == "whole":
    c = [full] * n
    need = [n // m] * m
    need[0] += n - sum(need)
else:
    c = [(1 | 2) & full if i % 2 else full for i in range(n)]
    need = [max(1, n // (4 * m))] * m
rng.shuffle(c) if kind == "random" else None
print(n, m)
print(*need)
print(*c)
