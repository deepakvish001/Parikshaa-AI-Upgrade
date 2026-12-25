import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, length, lean = A[1], A[2], A[3]
print(k)
print("".join("A" if rng.randint(1, 100) <= lean else "B" for _ in range(length)))
