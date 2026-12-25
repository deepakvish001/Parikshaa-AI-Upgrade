import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "one":
    n = 1
ops = []
for j in range(q):
    if kind == "nomirror":
        t = rng.choice([1, 3, 4, 5])
    elif kind == "mirrors":
        t = rng.choice([2, 2, 3, 4, 5])
    elif kind == "moves":
        t = rng.choice([1, 2, 1, 5, 4])
    elif kind == "slow":
        t = 1 if j % 2 == 0 else 5
    elif kind == "slowmix":
        t = rng.choice([1, 2, 5, 5])
    elif kind == "swaps":
        t = rng.choice([3, 3, 3, 1, 2, 4, 5])
    else:
        t = rng.randint(1, 5)
    if j == q - 1:
        t = rng.choice([4, 5])
    a = b = 0
    if t == 1:
        a = rng.choice([0, n, n - 1, 1, rng.randint(0, 10**9), 10**9])
        if kind.startswith("slow"):
            a = rng.randint(10**9 - 10**6, 10**9)
    elif t == 3:
        a, b = rng.randint(1, n), rng.randint(1, n)
    elif t in (4, 5):
        a = rng.randint(1, n)
    ops.append((t, a, b))
print(n, q)
for o in ops:
    print(*o)
