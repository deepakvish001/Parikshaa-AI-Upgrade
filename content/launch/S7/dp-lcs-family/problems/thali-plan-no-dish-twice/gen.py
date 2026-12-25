import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k = A[1], A[2], A[3]
print(*[rng.randint(1, rng.choice([3, 1000])) for _ in range(26)])
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(size)))
