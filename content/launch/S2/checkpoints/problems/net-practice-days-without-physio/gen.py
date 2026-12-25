import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, small = A[1], A[2]
g = rng.randint(2, 9)
a = g * rng.randint(1, small)
b = g * rng.randint(1, small) if rng.random() < 0.7 else rng.randint(1, small)
print(rng.randint(max(1, top // 2), top), a, b)
