import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, lo, hi, wet = A[1], A[2], A[3], A[4]
s = ["#" if rng.randrange(100) < wet else "." for _ in range(n)]
s[0] = s[-1] = "."
print(lo, hi)
print("".join(s))
