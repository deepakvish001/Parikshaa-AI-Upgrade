import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
C = {"small": 8, "tight": 3, "long": 10**9, "wave": 10**9, "big": 10**9, "full": 1000}.get(kind, 20)

def value(i):
    if kind == "small":
        return rng.randint(-6, 6)
    if kind == "tight":
        return rng.randint(-3, 3)
    if kind == "long":
        return rng.choice([0, 0, 0, 1])
    if kind == "wave":
        return 10**9 if i % 2 == 0 else -10**9
    if kind == "big":
        return rng.randint(-10**9, 10**9) // rng.choice([1, 1000])
    return rng.randint(-10, 30)

print(n, q, C)
print(*[value(i) for i in range(n)])
for t in range(q):
    if t < q - 1 and rng.random() < (0.05 if kind == "long" else 0.3):
        i = rng.randint(1, n)
        print(1, i, value(i - 1))
    else:
        if kind in ("long", "wave", "full"):
            l, r = rng.randint(1, min(n, 3)), n - rng.randint(0, min(n - 1, 2))
            l = min(l, r)
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
        x = rng.choice([0, C, rng.randint(0, C)])
        print(2, l, r, x)
