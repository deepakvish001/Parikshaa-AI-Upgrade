import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, hi = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
print("".join(rng.choice(letters) for _ in range(n)))
if len(A) > 5:
    print("a" * (m - 1) + "z")
else:
    print("".join(rng.choice(letters) for _ in range(m)))
print(*[rng.randint(1, hi) for _ in range(n)])
