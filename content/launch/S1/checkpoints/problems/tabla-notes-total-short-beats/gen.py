import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, letters = A[1], A[2]
print(n)
print(*[rng.choice(letters) for _ in range(n)])
