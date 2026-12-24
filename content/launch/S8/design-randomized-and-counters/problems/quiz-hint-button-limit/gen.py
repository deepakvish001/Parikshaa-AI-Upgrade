import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, window, players, gap = A[1], A[2], A[3], A[4], A[5]
print(k, window, q)
t = 1
for _ in range(q):
    t = min(10**9, t + rng.randint(0, gap))
    print(rng.randint(1, players), t)
