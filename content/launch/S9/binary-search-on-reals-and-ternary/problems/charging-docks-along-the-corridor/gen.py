import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
k = rng.randint(1, max(1, min(n, 4)))
if kind == "small":
    p = [(rng.randint(-20, 20), rng.randint(0, 8)) for _ in range(n)]
elif kind == "flat":
    p = [(rng.randint(-20, 20), 0) for _ in range(n)]
elif kind == "tall":
    p = [(rng.randint(-30, 30), rng.choice([0, 0, 1, 25])) for _ in range(n)]
elif kind == "column":
    a = rng.randint(-5, 5)
    p = [(a, rng.randint(0, 20)) for _ in range(n)]
elif kind == "same":
    q = (rng.randint(-5, 5), rng.randint(0, 5))
    p = [q] * n
elif kind == "line":
    p = [(rng.randint(-10, 10), 5) for _ in range(n)]
elif kind == "all":
    k = n
    p = [(rng.randint(-10, 10), rng.randint(0, 8)) for _ in range(n)]
elif kind == "clusters":
    k = 2
    p = [(rng.choice([-30, 0, 4]) + rng.randint(0, 6), rng.randint(0, 3)) for _ in range(n)]
elif kind == "big":
    k = rng.randint(1, 100)
    p = [(rng.randint(-10**6, 10**6), rng.randint(0, 1000)) for _ in range(n)]
elif kind == "one":
    k = 1
    p = [(rng.randint(-10**6, 10**6), rng.randint(0, 10**6)) for _ in range(n)]
elif kind == "many":
    k = n // 2
    p = [(rng.randint(-10**6, 10**6), rng.randint(0, 100)) for _ in range(n)]
elif kind == "nested":
    k = 50
    p = [(rng.randint(-10**6, 10**6), 0 if i % 2 else 10**5) for i in range(n)]
elif kind == "far":
    k = 1
    p = [(-10**6 if i % 2 else 10**6, 10**6) for i in range(n)]
else:
    k = 3
    p = [(rng.randint(-10**6, 10**6), 10**6 - rng.randint(0, 5)) for _ in range(n)]
rng.shuffle(p)
print(n, min(k, n))
for q in p:
    print(*q)
