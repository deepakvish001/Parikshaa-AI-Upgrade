import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, span, w = A[1], A[2], A[3]
print(n, rng.randint(0, span))
for p in sorted(rng.sample(range(span + 1), n)):
    print(p, rng.randint(1, w))
