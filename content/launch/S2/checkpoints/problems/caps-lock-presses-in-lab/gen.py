import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
out = []
up = rng.random() < 0.5
for _ in range(n):
    if rng.randint(1, 100) <= p:
        up = not up
    c = rng.choice(letters)
    out.append(c.upper() if up else c)
print("".join(out))
