import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
out = []
for i in range(n):
    if kind == "tiny":
        v = rng.randint(-150, 150)
    elif kind == "zero":
        v = rng.choice([0, 0, 5, -5, 100, -100])
    elif kind == "big":
        v = rng.choice([10**9, rng.randint(10**8, 10**9)])
    elif kind == "debt":
        v = -rng.randint(1, 10**9)
    elif kind == "swing":
        v = 10**9 if i % 2 == 0 else -(10**9) + 1
    else:
        v = rng.randint(-10**9, 10**9) // rng.choice([1, 1000, 100000])
    out.append(v)
print(*out)
