import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, S, top, loss = A[1], A[2], A[3], A[4]
print(n, S)
for _ in range(n):
    s = rng.randint(2, top)
    c = rng.randint(1, s - 1)
    u = rng.randint(0, loss)
    v = rng.randint(0, loss)
    print(c, u, s, v)
