import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    code = {"full": 0, "half": 1, "senior": 2, "pass": 3}.get(kind, rng.randint(0, 3))
    km = rng.randint(1, 200)
    if kind == "short":
        km = rng.randint(1, 4)
    elif kind == "edge":
        km = rng.choice([1, 9, 10, 11, 12, 200])
    elif kind == "max":
        km = 200
    print(code, km)
