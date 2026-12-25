import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k = A[1], A[2], A[3]
print(n, m)
if k == 0:
    for r in range(n):
        print("".join("ab"[(r + c) % 2] for c in range(m)))
else:
    letters = "abcdefghij"[:k]
    for r in range(n):
        print("".join(rng.choice(letters) for _ in range(m)))
