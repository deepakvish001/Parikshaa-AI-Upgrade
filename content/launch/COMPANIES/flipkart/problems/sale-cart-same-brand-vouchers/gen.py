import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6
if kind == "small":
    k = rng.randint(2, 4)
    c = rng.randint(0, 3)
    units = [(rng.randint(1, 3), rng.randint(1, 9)) for _ in range(n)]
elif kind == "onebrand":
    k = rng.randint(2, 3)
    c = rng.randint(0, 3)
    units = [(7, rng.randint(1, 9)) for _ in range(n)]
elif kind == "ties":
    k = 2
    c = rng.randint(1, 3)
    units = [(rng.randint(1, 2), 5) for _ in range(n)]
elif kind == "mixed":
    k = rng.randint(2, 5)
    c = rng.randint(1, n)
    units = [(rng.randint(1, max(1, n // 7)), rng.randint(1, top)) for _ in range(n)]
elif kind == "few":
    k = 3
    c = n // 10
    units = [(rng.randint(1, 5), rng.randint(1, top)) for _ in range(n)]
elif kind == "distinct":
    k = 2
    c = n
    units = [(i + 1, rng.randint(top // 2, top)) for i in range(n)]
elif kind == "whole":
    k = n
    c = 1
    units = [(10**6, rng.randint(top - 100, top)) for _ in range(n)]
elif kind == "heavy":
    k = 2
    c = n
    units = [(1 + i % 3, top) for i in range(n)]
else:  # pairs
    k = 2
    c = n // 8
    units = [(i // 3 + 1, rng.randint(1, top)) for i in range(n)]
    rng.shuffle(units)
print(n, k, c)
for b, p in units:
    print(b, p)
