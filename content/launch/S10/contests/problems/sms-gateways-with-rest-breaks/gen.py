import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**6
if kind == "small":
    n = rng.randint(1, A[2])
    k = rng.randint(1, A[3])
    g = [(rng.randint(1, 6), rng.randint(1, 4), rng.randint(0, 9)) for _ in range(n)]
elif kind == "norest":
    n = rng.randint(1, 5)
    k = rng.randint(1, 60)
    g = [(rng.randint(1, 5), rng.randint(1, 5), 0) for _ in range(n)]
elif kind == "same":
    n = rng.randint(2, 6)
    k = rng.randint(2, 80)
    one = (rng.randint(1, 5), rng.randint(1, 4), rng.randint(1, 9))
    g = [one] * n
elif kind == "longrest":
    n = rng.randint(1, 4)
    k = rng.randint(2, 50)
    g = [(rng.randint(1, 3), rng.randint(1, 3), rng.randint(20, 60)) for _ in range(n)]
elif kind == "random":
    n = A[2]
    k = rng.randint(10**11, 10**12)
    g = [(rng.randint(1, top), rng.randint(1, top), rng.randint(0, top)) for _ in range(n)]
elif kind == "fast":
    n, k = 50000, 10**12 - rng.randint(0, 100)
    g = [(1, rng.randint(top - 100, top), rng.randint(0, 3)) for _ in range(n)]
elif kind == "slow":
    n, k = A[2], 10**12
    g = [(top - rng.randint(0, 2), rng.randint(1, 2), top - rng.randint(0, 2)) for _ in range(n)]
elif kind == "one":
    n, k = 1, 10**12 - rng.randint(0, 5)
    g = [(top, A[2], top)]
elif kind == "mixed":
    n, k = 50000, 10**12
    g = [(top, 1, top)] + [(1, top, 0) if i % 2 else (rng.randint(1, 50), rng.randint(1, 50), rng.randint(0, 50)) for i in range(n - 1)]
else:
    n = 50000
    k = rng.randint(10**5, 10**6)
    g = [(rng.randint(1, top), rng.randint(1, 3), rng.randint(0, top)) for _ in range(n)]
print(n, k)
for t in g:
    print(*t)
