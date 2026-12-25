import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    k = rng.randint(2, 7)
    c = [rng.randint(-8, 8) for _ in range(n)]
elif kind == "negative":
    k = rng.randint(2, 9)
    c = [rng.randint(-10, -1) for _ in range(n)]
elif kind == "zero":
    k = rng.randint(1, 10**9)
    c = [0] * n
elif kind == "cancel":
    k = 10**9
    c = [rng.choice([-5, 5]) for _ in range(n)]
elif kind == "full":
    k = rng.randint(2, 6)
    c = [rng.randint(-9, 9) for _ in range(n)]
    c[-1] -= sum(c) % k
elif kind == "one":
    k = 1
    c = [rng.randint(-10**4, 10**4) for _ in range(n)]
elif kind == "max":
    k = rng.randint(10**8, 10**9)
    c = [rng.choice([-10**4, 10**4]) for _ in range(n)]
else:
    k = rng.randint(50, 1000)
    c = [rng.randint(-10**4, 10**4) for _ in range(n)]
print(n, k)
print(*c)
