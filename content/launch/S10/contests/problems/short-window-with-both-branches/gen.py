import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, x, y, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    a = [rng.randint(1, 30) for _ in range(n)]
    b = [rng.randint(1, 30) for _ in range(m)]
elif kind == "wide":
    a = [rng.randint(1, 10**9) for _ in range(n)]
    b = [rng.randint(1, 10**9) for _ in range(m)]
elif kind == "same":
    t = rng.randint(1, 10**9)
    a = [t] * n
    b = [t] * m
elif kind == "apart":
    a = [rng.randint(1, 1000) for _ in range(n)]
    b = [rng.randint(10**9 - 1000, 10**9) for _ in range(m)]
elif kind == "dups":
    a = [rng.choice([3, 8, 20]) for _ in range(n)]
    b = [rng.choice([5, 8, 40]) for _ in range(m)]
else:
    a = [rng.randint(1, 100) * 1000 + rng.randint(0, 3) for _ in range(n)]
    b = [rng.randint(1, 100) * 1000 + 500 for _ in range(m)]
    t = 5 * 10**8
    for i in range(min(x, n)):
        a[i] = t + rng.randint(0, 2000)
    for i in range(min(y, m)):
        b[i] = t + rng.randint(0, 2000)
    rng.shuffle(a)
    rng.shuffle(b)
print(n, m, x, y)
print(*a)
print(*b)
