import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(1, n)
if kind == "random":
    t = [(rng.randint(1, 20), rng.randint(1, 15)) for _ in range(n)]
elif kind == "same":
    d = rng.randint(1, 12)
    t = [(rng.randint(1, 15), d) for _ in range(n)]
elif kind == "bigfirst":
    t = [(rng.randint(10, 20), rng.randint(2, 4)) if i < n // 3 else (rng.randint(1, 5), rng.randint(4, 9)) for i in range(n)]
    k = rng.randint(max(1, n - n // 3 - 1), n)
elif kind == "tight":
    t = [(rng.randint(1, 6), i + 1) for i in range(n)]
    k = n
elif kind == "none":
    d = rng.randint(1, max(1, n - 1))
    t = [(rng.randint(1, 9), d) for _ in range(n)]
    k = n
elif kind == "equal":
    w = rng.randint(1, 12)
    t = [(w, rng.randint(1, 20)) for _ in range(n)]
elif kind == "wide":
    t = [(rng.randint(1, 10**9), rng.randint(1, 10**9)) for _ in range(n)]
elif kind == "large":
    t = [(rng.randint(10**8, 10**9), rng.randint(1, 3 * n)) for _ in range(n)]
    k = n // 2
elif kind == "all":
    t = [(rng.randint(10**9 - 100, 10**9), n + rng.randint(0, 5)) for _ in range(n)]
    k = n
elif kind == "one":
    t = [(10**9, rng.randint(1, 2)) for _ in range(n)]
    k = 1
elif kind == "mixed":
    t = [(10**9, rng.randint(1, n // 2)) if i % 2 else (rng.randint(1, 100), rng.randint(n // 2, n)) for i in range(n)]
    k = n // 2
else:
    t = [(10**9, i + 1) for i in range(n)]
    k = n
rng.shuffle(t)
print(n, k)
for w, d in t:
    print(w, d)
