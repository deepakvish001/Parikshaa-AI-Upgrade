import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    w = rng.randint(1, n // 2)
    a = arr(n, 1, rng.randint(1, 4))
elif kind == "equal":
    w = rng.randint(1, n // 2)
    a = [rng.randint(1, 100000)] * n
elif kind == "distinct":
    w = rng.randint(1, n // 2)
    a = rng.sample(range(1, 100001), n)
elif kind == "periodic":
    w = rng.randint(1, n // 2)
    base = arr(w, 1, 3)
    a = [base[i % w] for i in range(n)]
    for _ in range(rng.randint(0, 2)):
        a[rng.randrange(n)] = 4
elif kind == "halfw":
    w = n // 2
    a = arr(n, 1, 3)
elif kind == "quarter":
    w = n // 4
    a = arr(n, 1, 100000)
elif kind == "wide":
    w = n // 4
    a = arr(n, 1, 50)
else:
    w = 1
    a = arr(n, 1, 2)
print(n, w)
print(*a)
