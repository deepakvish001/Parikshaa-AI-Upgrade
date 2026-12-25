import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, q, c, m = A[2], A[3], A[4], A[5]
def value():
    if kind == "up":
        return rng.randint(max(0, m - 2), m)
    if kind == "down":
        return rng.randint(-m, 0)
    if kind == "swing":
        return rng.choice([-m, m])
    if kind == "max":
        return m
    if kind == "mostly_up":
        return rng.randint(-m // 4, m)
    return rng.randint(-m, m)
print(n, c, q)
print(*[value() for _ in range(n)])
for i in range(q):
    if i < q - 1 and rng.random() < (0.05 if kind in ("max", "wide") else 0.3):
        print(1, rng.randint(1, n), value())
        continue
    if kind in ("max", "wide"):
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    x = rng.choice([0, c, rng.randint(0, c)])
    print(2, l, max(l, r), x)
