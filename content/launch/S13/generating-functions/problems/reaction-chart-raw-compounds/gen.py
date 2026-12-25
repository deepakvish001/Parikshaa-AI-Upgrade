import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

print(A[1], A[2] if A[2] > 0 else rng.randint(1, 9 * 10**8))
