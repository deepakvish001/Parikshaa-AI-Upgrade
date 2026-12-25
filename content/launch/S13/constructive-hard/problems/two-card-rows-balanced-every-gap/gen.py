import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, mask = A[1], A[2]
if mask < 0:
    mask = rng.randrange(2 ** (k + 1))
print(k)
print("".join("RB"[mask >> i & 1] for i in range(k + 1)))
