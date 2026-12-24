import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, lo, hi = A[1], A[2], A[3]
alphabet = ["123456789", "0123", "012", "19", "1"][A[4]]
print("".join(rng.choice(alphabet) for _ in range(n)))
print(lo, hi)
