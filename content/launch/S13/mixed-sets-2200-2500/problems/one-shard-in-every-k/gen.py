import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, kind = A[1], A[2], A[3]
kinds = min(n, A[4]) if len(A) > 4 else n
pick = lambda: rng.randint(1, kinds)
if kind == "same":
    a = [n] * n
elif kind == "different":
    a = perm(n)
elif kind == "cycle":
    a = [i % kinds + 1 for i in range(n)]
elif kind == "bursts":
    a = []
    while len(a) < n:
        a += [pick()] * rng.randint(1, A[5])
    a = a[:n]
elif kind == "islands":
    a = [0] * n
    i = 0
    while i < n:
        size = rng.randint(1, A[5])
        for j in range(i, min(n, i + size)):
            a[j] = 1
        i += size * rng.randint(k - 1, k + 1) + rng.randint(0, 2)
    a = [v or rng.randint(min(2, n), n) for v in a]
elif kind == "thin":
    a = [1 if i % (k + rng.randint(-1, 1) or 1) == 0 else rng.randint(1, n) for i in range(n)]
elif kind == "skew":
    a = [min(kinds, int(1 / (1 - rng.random()))) for _ in range(n)]
elif kind == "ends":
    size = max(1, n // (2 * k))
    a = [1] * size + [rng.randint(1, n) for _ in range(n - 2 * size)] + [1] * size if n >= 2 * size else [1] * n
else:
    a = [pick() for _ in range(n)]
print(n, k)
print(*a)
