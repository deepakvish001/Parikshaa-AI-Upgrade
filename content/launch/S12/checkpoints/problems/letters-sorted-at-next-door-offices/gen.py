import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
x = [0] * n
w = [0] * n
if kind == "small":
    x = [rng.randint(0, 9) for _ in range(n)]
    w = [rng.randint(0, 3) for _ in range(n)]
elif kind == "open":
    x = [rng.randint(0, 20) for _ in range(n)]
    w = [rng.randint(1, 4) for _ in range(n)]
elif kind == "sparse":
    x = [rng.randint(0, 30) if i % 2 == 0 else 0 for i in range(n)]
    w = [rng.randint(1, 3) if i % 3 == 1 else 0 for i in range(n)]
elif kind == "random":
    x = [rng.randint(0, 10**6) for _ in range(n)]
    w = [rng.randint(1, 10**4) for _ in range(n)]
elif kind == "few":
    x = [rng.randint(0, 10**6) for _ in range(n)]
    w = [1 if i % 3 == 1 or i == n - 1 else 0 for i in range(n)]
elif kind == "slow":
    x = [10**6] * n
    w = [1 if i % 3 == 1 or i == n - 1 else 0 for i in range(n)]
elif kind == "one":
    x = [1] * n
    x[n // 2] = 10**6
    w = [1] * n
elif kind == "hole":
    x = [rng.randint(0, 10**6) for _ in range(n)]
    w = [rng.randint(1, 10**4) for _ in range(n)]
    x[n - 1] = 5
    for j in (n - 2, n - 1):
        w[j] = 0
elif kind == "bigroom":
    x = [10**6] * n
    w = [10**4] * n
    for i in range(0, n, 2):
        w[i] = 0
    x[0] = x[n - 1] = 0
    x = [10**6 if i == 1 else v // 1000 for i, v in enumerate(x)]
    w[0] = w[1] = w[2] = 0
    w[0] = 1
elif kind == "none":
    w = [rng.randint(0, 3) for _ in range(n)]
else:
    x = [rng.randint(0, 10**6) for _ in range(n)]
    w = [rng.choice([0, 0, 1, 10**4]) for _ in range(n)]
    for i in range(n):
        if i % 3 == 1:
            w[i] = max(w[i], 1)
    w[n - 1] = max(w[n - 1], 1)
print(n)
print(*x)
print(*w)
