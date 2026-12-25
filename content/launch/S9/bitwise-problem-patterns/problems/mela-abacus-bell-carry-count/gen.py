import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "tiny":
    a = arr(n, 0, 3)
elif kind == "small":
    a = arr(n, 0, 31)
elif kind == "equal":
    a = [rng.randint(1, 200)] * n
elif kind == "few":
    pool = [rng.randint(0, 100) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "chain":
    a = [rng.choice([1, 2**rng.randint(1, 9) - 1]) for _ in range(n)]
elif kind == "compl":
    a = []
    for i in range(n):
        v = rng.randint(0, 255)
        a.append(v if i % 2 else 256 - v)
elif kind == "zeros":
    a = [0 if rng.random() < 0.7 else rng.randint(0, 9) for _ in range(n)]
elif kind == "wide":
    a = arr(n, 0, top)
elif kind == "random":
    a = arr(n, 0, top)
elif kind == "full":
    a = [(1 << 29) - 1] * n
elif kind == "max":
    a = [top] * n
elif kind == "pairs":
    a = [1 if i % 2 else (1 << 29) - 1 for i in range(n)]
elif kind == "mixed":
    a = [top - rng.randint(0, 5) for _ in range(n)]
elif kind == "low":
    a = arr(n, 0, 3)
print(n)
print(*a)
