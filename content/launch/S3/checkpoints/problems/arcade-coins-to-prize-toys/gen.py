import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

big = A[1]
t = A[2]
print(t)
for _ in range(t):
    m = rng.randint(0, big)
    c = rng.randint(1, max(1, big // rng.choice([1, 5, 20])))
    w = rng.randint(1, big)
    p = rng.randint(1, big * rng.choice([1, 1, 10]) if big < 10**8 else big)
    print(m, c, w, p)
