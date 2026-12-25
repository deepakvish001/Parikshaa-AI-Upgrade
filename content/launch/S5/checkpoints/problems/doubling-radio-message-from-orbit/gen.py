import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, mode = A[1], A[2]
size = 2**k - 1
if mode == "right":
    m = size
elif mode == "mid":
    m = 2 ** (k - 1)
elif mode == "high":
    m = rng.randint(2 ** (k - 1), size)
else:
    m = rng.randint(1, size)
print(k, m)
