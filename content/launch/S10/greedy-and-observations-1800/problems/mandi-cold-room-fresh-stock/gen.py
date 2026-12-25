import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    life = rng.randint(1, min(n, 3))
    cap = rng.randint(0, 3)
    a = arr(n, 0, 3)
    b = arr(n, 0, 3)
elif kind == "feast":
    life = rng.randint(1, min(n, 3))
    cap = rng.randint(1, 4)
    a = [rng.choice([0, 3]) for _ in range(n)]
    b = [rng.choice([0, 1, 2]) for _ in range(n)]
elif kind == "random":
    life = rng.randint(1, n)
    cap = rng.randint(0, 10**9)
    a = arr(n, 0, 10**9)
    b = arr(n, 0, 10**9)
elif kind == "huge":
    life, cap = n, 10**9
    a = [10**9] * n
    b = [10**9] * n
elif kind == "late":
    life, cap = n, 10**9
    a = [10**9] + [0] * (n - 1)
    b = [0] * (n // 2) + [10**9] * (n - n // 2)
elif kind == "age":
    life, cap = 3, 10**9
    a = [10**9 if i % 2 == 0 else 1 for i in range(n)]
    b = [1 if i % 2 == 0 else 10**9 for i in range(n)]
else:
    life, cap = n, 5
    a = arr(n, 10**8, 10**9)
    b = arr(n, 10**8, 10**9)
print(n, life, cap)
print(*a)
print(*b)
