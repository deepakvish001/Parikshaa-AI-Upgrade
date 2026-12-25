import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, top, longest = A[1], A[2], A[3], A[4]
print(n, w)
for _ in range(n):
    length = rng.randint(1, longest)
    start = rng.randint(0, top - length)
    print(rng.randint(1, 2), start, start + length, rng.randint(1, 10000))
