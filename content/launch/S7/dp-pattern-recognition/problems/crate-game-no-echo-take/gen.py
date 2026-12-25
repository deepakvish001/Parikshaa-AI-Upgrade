import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, most, big = A[1], A[2], A[3]
m = rng.randint(1, most)
sizes = sorted(rng.sample(range(1, big + 1), m))
n = rng.randint(1, top)
if A[0] >= 40:
    n = top
if A[0] >= 50:
    sizes = list(range(91, 101))
print(n, len(sizes))
print(*sizes)
