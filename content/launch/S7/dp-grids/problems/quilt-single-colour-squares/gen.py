import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, colours = A[1], A[2], A[3]
print(n, m)
for i in range(n):
    print("".join(rng.choice("abcdefghij"[:colours]) for _ in range(m)))
