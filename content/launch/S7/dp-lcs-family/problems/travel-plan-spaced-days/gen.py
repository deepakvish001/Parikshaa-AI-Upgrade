import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, letters, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(lo, hi)
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:letters]) for _ in range(size)))
