import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, longest = A[1], A[2], A[3]
print(n)
share = rng.choice([0.1, 0.3])
if len(A) > 4:
    share = 0.0
for _ in range(n):
    b = 1 if rng.random() < share else 0
    print(rng.randint(1, longest), rng.randint(max(1, top // 4), top), b)
