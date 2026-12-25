import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, rain = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = max(1, total // t)
    k = rng.randint(1, min(n, 6 if rain else n))
    print(n, k)
    print("".join("R" if rng.randrange(100) < rain else rng.choice("SC") for _ in range(n)))
