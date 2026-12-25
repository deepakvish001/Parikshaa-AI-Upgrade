import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, n, digits = A[1], A[2], str(A[3])
print(top)
print("".join(rng.choice(digits) for _ in range(n)) if n > 0 else "")
