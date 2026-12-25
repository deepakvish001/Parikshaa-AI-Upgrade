import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
top = 100000
step = 1
if kind == "near":
    year = arr(n, 1, rng.randint(5, 12))
elif kind == "tops":
    year = arr(n, top - 12, top)
elif kind == "grid":
    step = rng.randint(2, 9)
    year = [1 + step * rng.randint(0, 8) for _ in range(n)]
elif kind == "run":
    year = [(i % max(3, n // 3)) + 1 for i in range(n)]
    rng.shuffle(year)
elif kind == "ends":
    year = [rng.choice([1, 50000, 99999, 100000, 2, 3, 50001]) for _ in range(n)]
elif kind == "all":
    year = rng.sample(range(1, top + 1), n)
elif kind == "dense":
    year = rng.sample(range(1, n + n // 8 + 3), n)
elif kind == "spread":
    year = [1 + (i * (top - 1)) // max(1, n - 1) for i in range(n)]
    rng.shuffle(year)
else:
    year = arr(n, 1, top)
print(n, q)
print(*year)
for i in range(q):
    if kind in ("all", "dense", "spread") and n > 100:
        a = rng.randint(1, n // 8 + 1)
        b = rng.randint(n - n // 8, n)
    else:
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind == "near":
        d = rng.randint(1, 5)
    elif kind == "tops":
        d = rng.randint(1, 7)
    elif kind == "grid":
        d = step * rng.randint(1, 4)
    elif kind == "ends":
        d = rng.choice([1, 49999, 50000, 2])
    elif kind in ("run", "dense"):
        d = rng.choice([1, rng.randint(1, 4), rng.randint(1, max(1, n // 3))])
    else:
        present = year[rng.randrange(n)]
        d = rng.choice([1, rng.randint(1, 50000), max(1, min(50000, abs(present - year[rng.randrange(n)])))])
    if i % 3 == 2 and n <= 100:
        a, b = last
    last = (a, b)
    print(a, b, min(50000, max(1, d)))
