import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
g = rng.randint(1, 12)
p = rng.randint(0, 12)
needs = arr(n, 1, 5)
earns = arr(n, 0, 5)
if kind == "zero":
    p = 0
elif kind == "tight":
    g = sum(needs[: n // 2 + 1])
    p = sum(earns[: n // 2 + 1])
    p = min(p, 100)
    g = min(g, 100)
elif kind == "impossible":
    needs = arr(n, 3, 8)
    g = rng.randint(1, 5)
    p = 100
elif kind == "same":
    needs = [2] * n
    earns = [3] * n
    g = rng.randint(2, 14)
    p = rng.randint(0, 12)
elif kind == "over":
    g = 30
    p = rng.randint(1, 4)
    earns = arr(n, 3, 9)
elif kind == "free":
    earns = [0] * n
    p = rng.choice([0, 1])
elif kind == "ones":
    needs = [1] * n
    earns = arr(n, 0, 3)
    g = rng.randint(1, n)
elif kind == "max":
    g, p = 100, 100
    needs = arr(n, 1, 3)
    earns = arr(n, 1, 100)
elif kind == "huge":
    g, p = 100, 0
    needs = [1] * n
    earns = arr(n, 0, 100)
elif kind == "cap":
    g, p = 100, 100
    needs = [1] * n
    earns = [100] * n
elif kind == "mixed":
    g, p = 100, rng.randint(30, 100)
    needs = arr(n, 1, 10)
    earns = arr(n, 0, 20)
elif kind == "heavy":
    g, p = 100, 50
    needs = arr(n, 30, 100)
    earns = arr(n, 20, 100)
print(n, g, p)
print(*needs)
print(*earns)
