import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
if kind == "zero":
    c = [0] * t
elif kind == "one":
    c = [1] * t
elif kind == "gaps":
    c = [rng.choice([0, 0, hi]) for _ in range(t)]
elif kind == "big":
    c = [0] * t
    c[rng.randrange(t)] = hi
else:
    c = [rng.randint(0, hi) for _ in range(t)]
s = 0
for i in range(t):
    c[i] = min(c[i], 1000 - s)
    s += c[i]
print(t)
print(*c)
