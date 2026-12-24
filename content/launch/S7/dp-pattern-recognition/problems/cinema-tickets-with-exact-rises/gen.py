import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 1:
    top = A[2]
    a = rng.randint(1, top)
    b = rng.randint(a, top)
    k = rng.randint(0, len(str(top)) - 1)
else:
    a = rng.randint(1, 10**9)
    b = rng.randint(10**17, 10**18)
    k = rng.randint(2, 8)
    if mode == 3:
        a, b = 1, 10**18
print(a, b, k)
