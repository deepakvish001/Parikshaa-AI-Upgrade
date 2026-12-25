import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "small":
    a = arr(n, 0, 5)
    ch = [(rng.randint(1, n), rng.randint(0, 5)) for _ in range(q)]
elif kind == "equal":
    a = [7] * n
    ch = [(rng.randint(1, n), rng.choice([7, 7, 8, 0])) for _ in range(q)]
elif kind == "join":
    a = [rng.randint(0, 2) for _ in range(n)]
    for i in (0, 1, n - 1, n - 2):
        a[i % n] = rng.randint(50, 100)
    ch = [(rng.choice([1, 2, n - 1, n]), rng.randint(0, 100)) for _ in range(q)]
elif kind == "zero":
    a = [0] * n
    ch = [(rng.randint(1, n), rng.choice([0, 0, 3])) for _ in range(q)]
elif kind == "huge":
    a = [10**9] * n
    ch = [(rng.randint(1, n), 10**9 - rng.randint(0, 5)) for _ in range(q)]
elif kind == "ends":
    a = arr(n, 10**8, 10**9)
    ch = [(rng.choice([1, n]), rng.randint(0, 10**9)) for _ in range(q)]
else:
    a = arr(n, 0, 10**9)
    ch = [(rng.randint(1, n), rng.randint(0, 10**9)) for _ in range(q)]
print(n, q)
print(*a)
for p, w in ch:
    print(p, w)
