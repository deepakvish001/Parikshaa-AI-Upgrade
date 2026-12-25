import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
small = n <= 8
for i in range(n):
    t = rng.randint(1, 10)
    w = rng.randint(1, 9 if small else 1000)
    f = rng.randint(0, 200 if small else 10**6)
    if kind == "sameratio":
        t = rng.randint(1, 5)
        w = t * (2 if small else 50)
    elif kind == "free":
        f = rng.choice([0, 0, f])
    elif kind == "dear":
        f = 10**7
    elif kind == "cheap":
        f = rng.randint(0, 30 if small else 20000)
    elif kind == "heavy":
        t, w, f = 10, rng.randint(990, 1000), 10**7
    elif kind == "close":
        f = w * t * rng.randint(1, 3 if small else n // 2 + 1)
    elif kind == "equal":
        t, w, f = 3, 5, 40 if small else 90000
    print(t, w, f)
