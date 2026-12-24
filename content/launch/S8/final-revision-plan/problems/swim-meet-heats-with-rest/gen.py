import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, hi, rest = A[1], A[2], A[3], A[4]
print(n, k)
for _ in range(n):
    print(rng.randint(max(1, hi // 2), hi), rng.randint(0, min(rest, n)))
