import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap = A[1]
p = rng.randint(1, min(cap, 500))
q = rng.randint(1, min(cap, 20))
m = rng.randint(p * q, max(p * q, min(cap * 20, 10000)))
print(p, q, m)
