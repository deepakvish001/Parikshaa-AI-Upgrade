import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
S = n * (n + 1) // 2
if kind == "zero":
    t = S % m
elif kind == "reach":
    t = (S - 2 * rng.randint(0, S)) % m
elif kind == "most":
    m = max(m, 2 * S + 3)
    t = (S - 2 * (S - rng.randint(0, min(S, 4)))) % m
elif kind == "over":
    t = (S + 2) % m
elif kind == "odd":
    m += m % 2
    t = (S - 1 - 2 * rng.randint(0, 3)) % m
elif kind == "wrapodd":
    m += 1 - m % 2
    t = (S - 1) % m
else:
    t = rng.randrange(m)
print(n, m, t)
