import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n, k = rng.randint(1, 5), rng.randint(1, 6)
    t = rng.randint(n, n * k)
elif kind == "any":
    n, k = rng.randint(1, 5), rng.randint(1, 5)
    t = rng.randint(1, n * k + 3)
elif kind == "edge":
    n, k = rng.randint(1, 6), rng.randint(1, 5)
    t = rng.choice([n, n * k, n * k + 1, n + 1, max(1, n - 1)])
elif kind == "large":
    n, k = rng.randint(300, 500), rng.randint(50, 1000)
    t = rng.randint(max(n, 3000), 5000)
    t = min(t, n * k)
elif kind == "full":
    n, k, t = 500, 1000, 5000
elif kind == "wide":
    n, k, t = 500, 1000 - rng.randint(0, 5), 4990 + rng.randint(0, 10)
elif kind == "coin":
    n, k, t = 500, 2, 750 + rng.randint(-20, 20)
elif kind == "tens":
    n, k, t = 500, 10, 2750 + rng.randint(-100, 100)
else:
    n, k, t = 5, 1000, 2500 + rng.randint(-100, 100)
print(n, k, t)
