import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, c, kind = A[1], A[2], A[3]
span = {"mix": 40, "tie": 3, "wide": 1440, "one": 0}[kind]
reps = 4 if n < 10 else 20
print(n, c)
for _ in range(n):
    print(rng.randint(1, 99999), rng.randint(0, span), rng.randint(1, reps), rng.randint(1, 2 if kind == "tie" else 60 if kind == "wide" else 9), rng.randint(1, 20))
for _ in range(c):
    print(rng.randint(0, span + 10 if span < 1400 else 1440), rng.randint(1, n), rng.randint(1, 20))
