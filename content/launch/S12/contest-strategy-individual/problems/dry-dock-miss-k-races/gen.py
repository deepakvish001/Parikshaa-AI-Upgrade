import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 10 if n <= 100 else 10**6
low, high = 0, 2 * V
start = rng.randint(low, high)
k = rng.randint(1, n)
delta = [rng.randint(-V, V) for _ in range(n)]
if kind == "tight":
    high = low + rng.randint(0, 3)
    start = rng.randint(low, high)
elif kind == "open":
    low, high, start = 0, 10**9, 5 * 10**8
elif kind == "one":
    k = 1
elif kind == "all":
    k = n
elif kind == "swing":
    delta = [rng.choice([-V, V]) for _ in range(n)]
    high = V
    start = rng.randint(0, V)
elif kind == "flat":
    delta = [rng.choice([0, 0, 1]) for _ in range(n)]
elif kind == "half":
    k = n // 2 or 1
    high = 10**9
print(n, k, start, low, high)
print(*delta)
