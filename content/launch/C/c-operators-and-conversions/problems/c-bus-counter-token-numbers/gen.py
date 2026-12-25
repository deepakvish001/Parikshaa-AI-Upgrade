import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, q, kind = A[1], A[2], A[3]
w = {"mix": [4, 3, 2], "issue": [8, 1, 1], "call": [3, 6, 1], "cancel": [3, 1, 6], "empty": [1, 3, 3]}[kind]
print(s, q)
for _ in range(q):
    print(rng.choices([1, 2, 3], weights=w)[0])
