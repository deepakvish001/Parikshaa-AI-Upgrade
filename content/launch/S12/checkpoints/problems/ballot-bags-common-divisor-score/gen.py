import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
small = n <= 12
limit = rng.choice([n, rng.randint(1, n), max(1, n // 2)])
if kind == "random":
    a = arr(n, 1, 12 if small else 10**9)
    cost = rng.randint(0, 6 if small else 10**9)
elif kind == "divisible":
    base = 6 if small else 360360
    a = [base * rng.choice([1, 2, 3, 4, 6]) // rng.choice([1, 2, 3, 6]) for _ in range(n)]
    cost = rng.randint(0, 2 * base)
elif kind == "powers":
    a = [2 ** (rng.randint(0, 4 if small else 29)) for _ in range(n)]
    cost = rng.randint(0, 8 if small else 10**6)
elif kind == "stairs":
    top = 4 if small else 29
    a = [2 ** (i % (top + 1)) for i in range(n)]
    cost = rng.randint(0, 3 if small else 1000)
    limit = n
elif kind == "equal":
    v = rng.randint(1, 9 if small else 10**9)
    a = [v] * n
    cost = rng.choice([0, v - 1, v, v + 1])
elif kind == "costly":
    a = arr(n, 1, 9 if small else 1000)
    a = [x * (1 if small else 720720) for x in a]
    cost = 30 if small else 10**9
elif kind == "cheap":
    a = arr(n, 1, 9 if small else 10**9)
    cost = 0
elif kind == "huge":
    a = [10**9 - rng.choice([0, 0, 0, 1]) for _ in range(n)]
    cost = 0
    limit = rng.choice([1, 2, n])
else:
    g = 2 * 3 * 5 * 7
    a = [rng.choice([g, g * 2, g // 2, g // 7, 11, g * 11]) for _ in range(n)]
    cost = rng.randint(0, 300)
if len(A) > 3:
    limit = n if A[3] == "full" else 1
print(n, limit, cost)
print(*a)
