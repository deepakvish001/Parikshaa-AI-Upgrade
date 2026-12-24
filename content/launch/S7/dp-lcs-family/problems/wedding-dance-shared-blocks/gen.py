import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, letters, k = A[1], A[2], A[3], A[4]
print(k)
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:letters]) for _ in range(size)))
