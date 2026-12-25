import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "two":
    k = rng.randint(1, max(1, n // 3))
    a = [rng.randint(1, 2) for _ in range(n)]
elif kind == "few":
    k = rng.randint(1, 3)
    a = [rng.randint(1, 4) for _ in range(n)]
elif kind == "same":
    k = rng.randint(1, n)
    a = [rng.randint(1, 100000)] * n
elif kind == "blocks":
    size = rng.randint(2, 5) if n < 100 else rng.randint(50, 500)
    k = max(1, size - 1)
    a = []
    s = 0
    while len(a) < n:
        s += 1
        a += [1 + s % 5] * rng.randint(size - 1, size + 2)
    a = a[:n]
elif kind == "distinct":
    k = rng.randint(1, 2)
    a = perm(n)
elif kind == "bigk":
    k = max(1, n // 2)
    a = [rng.randint(1, 3) for _ in range(n)]
elif kind == "nearly":
    k = n
    a = [rng.randint(1, 100000) for _ in range(n)]
elif kind == "tail":
    k = max(1, n // 4)
    a = [1 + i % 7 for i in range(n // 2)]
    a += [100000] * (n - len(a))
else:
    k = rng.randint(1, max(1, n // 4))
    a = [rng.randint(1, max(2, n // 6)) for _ in range(n)]
print(n, k)
print(*a)
