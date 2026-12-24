import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, alpha, k = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
print("".join(rng.choice(letters) for _ in range(n)))
print("".join(rng.choice(letters) for _ in range(m)))
print(k)
