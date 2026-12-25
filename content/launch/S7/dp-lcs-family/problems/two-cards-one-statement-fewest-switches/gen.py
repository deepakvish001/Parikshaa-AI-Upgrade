import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, mode = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
a = "".join(rng.choice(letters) for _ in range(n))
b = "".join(rng.choice(letters) for _ in range(m))
if mode == 0:
    c = "".join(rng.choice(letters) for _ in range(n + m))
else:
    order = [0] * n + [1] * m
    rng.shuffle(order)
    x, y = iter(a), iter(b)
    c = "".join(next(x) if o == 0 else next(y) for o in order)
print(a)
print(b)
print(c)
