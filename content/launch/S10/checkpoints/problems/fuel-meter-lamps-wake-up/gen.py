import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
LIMIT = 10**18
print(t)
for _ in range(t):
    if kind == "tiny":
        a = rng.randint(0, 40)
        b = a + rng.randint(0, 60)
    elif kind == "carry":
        edge = 10 ** rng.randint(1, 17) * rng.randint(1, 9)
        a = edge - rng.randint(0, 40)
        a = max(a, 0)
        b = a + rng.randint(0, 80)
    elif kind == "top":
        b = LIMIT - rng.randint(0, 100)
        a = b - rng.randint(0, 150)
    elif kind == "same":
        a = b = rng.randint(0, LIMIT)
    elif kind == "mid":
        a = rng.randint(0, LIMIT - 500)
        b = a + rng.randint(0, 300)
    elif kind == "wide":
        a, b = sorted((rng.randint(0, LIMIT), rng.randint(0, LIMIT)))
    else:
        a = rng.randint(0, 5)
        b = LIMIT - rng.randint(0, 5)
    print(a, b)
