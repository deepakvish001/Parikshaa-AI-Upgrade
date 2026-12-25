import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m = A[1], A[2], A[3]
print(n, k)
if A[4] == 1:
    print("L" * m)
else:
    print("".join(rng.choice("LR") for _ in range(m)))
