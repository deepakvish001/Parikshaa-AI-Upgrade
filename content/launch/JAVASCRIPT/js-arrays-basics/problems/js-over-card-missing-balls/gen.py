import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
p = {"none": 0, "all": 100, "few": 20, "half": 55, "zeros": 70}[kind]
balls = [b for b in range(1, n + 1) if rng.randint(1, 100) <= p]
rng.shuffle(balls)
print(n, len(balls))
for b in balls:
    print(b, 0 if kind == "zeros" else rng.randint(0, 6))
