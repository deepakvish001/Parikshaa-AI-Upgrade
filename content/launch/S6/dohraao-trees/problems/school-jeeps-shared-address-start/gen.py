import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, longest, letters = A[1], A[2], A[3], A[4]
codes = []
left = 100000
for i in range(n):
    size = rng.randint(1, max(1, min(longest, left - (n - i - 1))))
    left -= size
    codes.append("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:letters]) for _ in range(size)))
print(n, k)
print("\n".join(codes))
