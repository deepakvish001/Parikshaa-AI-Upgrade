import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = int(A[2])
print(t)
for _ in range(t):
    if kind == "tiny":
        b = rng.randint(2, 6)
        c = rng.randint(1, b - 1)
        k = rng.randint(1, 120)
    elif kind == "full":
        b = rng.randint(2, 6)
        c = b - 1
        k = rng.randint(1, 120)
    elif kind == "single":
        b = rng.randint(2, 9)
        c = 1
        k = rng.randint(1, 150)
    elif kind == "block":
        b = rng.randint(2, 6)
        c = rng.randint(1, b - 1)
        k = max(1, (c + 1) ** rng.randint(1, 4 if c < 3 else 3) + rng.randint(-1, 1))
    elif kind == "large":
        b = rng.randint(2, 1000)
        c = rng.randint(1, b - 1)
        k = rng.randint(10**14, 10**15)
    elif kind == "binary":
        b = rng.randint(900, 1000)
        c = 1
        k = 10**15 - rng.randint(0, 1000)
    elif kind == "heavy":
        b = 1000
        c = rng.randint(990, 999)
        k = 10**15 - rng.randint(0, 1000)
    else:
        b = rng.randint(2, 4)
        c = 1
        k = 10**15 - rng.randint(0, 5)
    print(b, c, k)
