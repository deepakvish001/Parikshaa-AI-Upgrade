import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "random":
    c = arr(n, 1, A[3])
elif kind == "same":
    c = [A[3]] * n
elif kind == "distinct":
    c = perm(n)
elif kind == "once":
    c = [1] * n
    c[rng.randrange(n)] = 10**9
elif kind == "ends":
    c = [2] * n
    c[0] = c[-1] = 1
elif kind == "blocks":
    c = [1 + i * A[3] // n for i in range(n)]
else:
    c = [1 + i % A[3] for i in range(n)]
print(n)
print(*c)
