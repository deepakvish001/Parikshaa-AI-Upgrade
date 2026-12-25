import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, share = A[1], A[2]
print(n)
print("".join("R" if rng.randint(1, 100) <= share else "D" for _ in range(n)))
