import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def kitchens(t):
    return [rng.randint(1, max(1, min(n, t))) for _ in range(n)]
k = 1
L = n
R = rng.randint(1, 20)
F = rng.randint(0, 20)
if kind == "random":
    c = kitchens(rng.randint(1, 4))
    k = rng.randint(1, min(n, 3))
    L = rng.randint(1, n)
elif kind == "exact":
    c = kitchens(3)
    k = min(n, rng.randint(2, 3))
    L = n
    R = rng.randint(10, 30)
    F = rng.randint(0, 5)
elif kind == "one":
    c = [1] * n
    k = rng.randint(1, min(n, 4))
    L = rng.randint(min(n, k), n)
elif kind == "tight":
    c = kitchens(3)
    k = rng.randint(1, min(n, 3))
    L = min(n, k + rng.randint(0, 2))
elif kind == "costly":
    c = kitchens(3)
    k = rng.randint(1, min(n, 2))
    L = rng.randint(1, n)
    R = rng.randint(1, 5)
    F = rng.randint(20, 60)
elif kind == "free":
    c = kitchens(4)
    k = rng.randint(1, min(n, 3))
    L = rng.randint(1, n)
    F = 0
elif kind == "distinct":
    c = list(range(1, n + 1))
    rng.shuffle(c)
    k = rng.choice([1, 1, 2 if n > 1 else 1])
    L = rng.randint(1, n)
elif kind == "bigk":
    c = kitchens(2)
    k = max(1, n - rng.randint(0, 3))
    L = max(1, n - rng.randint(0, 2))
elif kind == "large":
    c = kitchens(rng.choice([3, 30, 300]))
    k = rng.randint(1, 4)
    L = rng.randint(n // 2, n)
    R, F = 10**4, rng.randint(0, 30000)
elif kind == "few":
    c = kitchens(2)
    k = 2
    L = n
    R, F = 10**4, 5000
elif kind == "debt":
    c = kitchens(100)
    k = 1
    L = rng.choice([1, 2, 3])
    R, F = 10**4, 10**9
elif kind == "debtlong":
    c = kitchens(100)
    k = 3
    L = n // 2
    R, F = 10**4, 10**9
elif kind == "repeat":
    c = [i % 50 + 1 for i in range(n)]
    k = 7
    L = n
    R, F = 10**4, 100
elif kind == "blocks":
    k = 5
    c = []
    x = 0
    while len(c) < n:
        x += 1
        c += [x % 200 + 1] * rng.randint(3, 7)
    c = c[:n]
    L = n - 1
    R, F = 9999, 1
else:
    c = [1] * n
    k = n // 3
    L = n
    R, F = 10**4, 1
print(n, k, L, R, F)
print(*c)
