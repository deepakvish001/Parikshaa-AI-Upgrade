import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    if kind == "small":
        t, c, h = rng.randint(1, 4), rng.randint(1, 4), rng.randint(1, 40)
    elif kind == "random":
        t, c, h = rng.randint(1, 1000), rng.randint(1, 1000), rng.randint(1, 10**9)
    elif kind == "dear":
        t, c, h = rng.randint(900, 1000), rng.randint(900, 1000), 10**9
    elif kind == "top":
        t, c, h = 1000, 1000, 10**9
    elif kind == "sameratio":
        k = rng.randint(1, 5)
        t, c, h = 2 * k, 3 * k, rng.randint(1, 200)
    elif kind == "cheapfee":
        t, c, h = rng.randint(1, 1000), rng.randint(1, 1000), rng.randint(1, 1000)
    elif kind == "blocker":
        t, c, h = (1000, 900, 1) if i == n - 1 else (rng.randint(1, 3), 1000, 10**9)
    else:
        t, c = rng.randint(1, 1000), rng.randint(1, 1000)
        h = rng.randint(1, 1000) * rng.randint(1, max(1, n * 500))
        h = min(h, 10**9)
    print(t, c, h)
