import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

M, c, a, b = A[1], A[2], A[3], A[4]
if a == 0:
    a = rng.randint(1, M)
if b == 0:
    b = rng.randint(1, M)
if len(A) > 5:
    s, t = 0, M
else:
    s, t = rng.randint(0, M), rng.randint(0, M)
others = [x for x in range(M + 1) if x != s]
broken = rng.sample(others, min(c, len(others)))
print(M, s, t, a, b, len(broken))
if broken:
    print(*broken)
