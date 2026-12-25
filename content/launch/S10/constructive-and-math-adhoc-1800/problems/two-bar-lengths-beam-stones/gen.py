import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = (10 ** 7 if kind == "allneg" else 10 ** 9) if n > 100 else 9
if kind == "coprime":
    k = max(1, n // 2 - 1) if rng.random() < 0.5 else rng.randint(1, max(1, n // 2))
    m = k + 1 if 2 * k + 1 <= n else 1
    if k + m > n:
        k, m = 1, 1
elif kind in ("common", "allneg", "oneodd", "zeros", "allodd"):
    g = rng.choice([2, 2, 3, 4]) if n >= 8 else 2
    if 3 * g > n:
        g = 1
    top = n // g
    p = rng.randint(1, max(1, min(top - 1, 5)))
    q = rng.randint(1, max(1, top - p))
    k, m = g * p, g * q
elif kind == "wide":
    g = 1000
    k, m = 2 * g, 3 * g
else:
    k = rng.randint(1, n - 1)
    m = rng.randint(1, n - k)
x, y = k, m
while y:
    x, y = y, x % y
g = x
a = [rng.randint(1, big) * rng.choice([1, -1]) for _ in range(n)]
if kind == "allneg":
    a = [-abs(v) for v in a]
if kind == "zeros":
    a = [v if rng.random() < 0.6 else 0 for v in a]
if kind in ("oneodd", "allodd", "wide"):
    a = [rng.randint(big // 2, big) for _ in range(n)]
    classes = [r for r in range(g)]
    rng.shuffle(classes)
    if kind == "oneodd":
        odd = classes[:1]
    elif kind == "allodd":
        odd = classes
    else:
        odd = classes[: g // 2 + 1]
    for r in odd:
        a[r + g * rng.randrange((n - r - 1) // g + 1)] *= -1
print(n, k, m)
print(*a)
