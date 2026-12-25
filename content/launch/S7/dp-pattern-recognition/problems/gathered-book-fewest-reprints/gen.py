import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, mode = A[1], A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"[:k]
a = "".join(rng.choice(abc) for _ in range(n))
b = "".join(rng.choice(abc) for _ in range(m))
if mode == "mix":
    order = [0] * n + [1] * m
    rng.shuffle(order)
    p = [iter(a), iter(b)]
    c = [next(p[t]) for t in order]
    for _ in range(rng.randint(0, 2)):
        c[rng.randrange(n + m)] = rng.choice(abc)
    c = "".join(c)
else:
    c = "".join(rng.choice(abc) for _ in range(n + m))
print(a)
print(b)
print(c)
