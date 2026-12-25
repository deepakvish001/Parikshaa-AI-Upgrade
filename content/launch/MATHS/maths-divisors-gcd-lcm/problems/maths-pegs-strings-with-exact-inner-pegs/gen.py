import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, h, k = A[1], A[2], A[3]
if w < 0:
    w, h = rng.randint(1, -w), rng.randint(1, -h)
if k < 0:
    k = rng.randint(0, -k)
print(w, h, k)
