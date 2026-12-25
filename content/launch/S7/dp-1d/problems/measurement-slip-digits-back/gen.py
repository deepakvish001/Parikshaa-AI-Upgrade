import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, lo, hi, digits = A[1], A[2], A[3], A[4]
print(lo, hi)
print("".join(str(rng.choice(digits and list(map(int, str(digits))) or [0])) for _ in range(n)))
