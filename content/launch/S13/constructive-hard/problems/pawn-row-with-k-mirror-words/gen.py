import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
orders = []
if kind == "all":
    lo, hi = A[2], A[3]
    orders = [(n, k) for n in range(lo, hi + 1, 2) for k in range(1, n + 1)]
elif kind == "some":
    t, hi = A[2], A[3]
    for _ in range(t):
        n = 2 * rng.randint(1, hi // 2)
        orders.append((n, rng.randint(max(1, min(7, n - 2)), n)))
elif kind == "low":
    # small k for every remainder of n modulo 6
    lo, step, t = A[2], A[3], A[4]
    for i in range(t):
        orders.append((lo + step * i, 8 + rng.randint(0, 4)))
elif kind == "nine":
    lo, step, t = A[2], A[3], A[4]
    orders = [(lo + step * i, 9) for i in range(t)]
elif kind == "one":
    orders = [(A[2], A[3])]
elif kind == "wide":
    t, size = A[2], A[3]
    for _ in range(t):
        n = 2 * rng.randint(size // 4, size // 2)
        orders.append((n, rng.randint(8, n)))
print(len(orders))
for o in orders:
    print(*o)
