import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

most, top = A[1], A[2]
n = rng.randint(1, most)
if A[0] >= 40:
    n = most
d = rng.randint(0, max(0, top // 2))
if A[0] >= 40:
    d = rng.randint(1, 50)
if A[0] >= 50:
    d = 1
print(n, d)
for _ in range(n):
    a = rng.randint(1, top)
    b = rng.randint(a, top)
    if A[0] >= 50:
        a, b = 1, top
    print(a, b)
