import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, percent = A[1], A[2]
print(n)
for _ in range(n):
    print("".join("1" if rng.randrange(100) < percent else "0" for _ in range(n)))
