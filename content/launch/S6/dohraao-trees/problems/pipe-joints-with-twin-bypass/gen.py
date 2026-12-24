import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top = A[1], A[2]
print(q)
for _ in range(q):
    a = rng.randint(1, top)
    kind = rng.randrange(4)
    if kind == 0:
        b = a ^ 1 if a > 1 else 1
    elif kind == 1:
        b = max(1, a >> rng.randint(0, 5))
    else:
        b = rng.randint(1, top)
    if b > 10**9:
        b = a
    print(a, b)
