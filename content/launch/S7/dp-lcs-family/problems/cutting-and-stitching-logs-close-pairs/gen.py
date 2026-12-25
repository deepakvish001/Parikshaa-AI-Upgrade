import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, d, mode = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
a = "".join(rng.choice(letters) for _ in range(n))
if mode == 0:
    b = "".join(rng.choice(letters) for _ in range(n))
else:
    shift = rng.randint(1, max(1, d + 1))
    b = "".join(rng.choice(letters) for _ in range(shift))
    b = (b + "".join(c if rng.random() < 0.9 else rng.choice(letters) for c in a))[:n]
print(a)
print(b)
print(d)
