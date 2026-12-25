import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind, w = A[:4]
full = [1, 1, 2, 3, 6, 11, 20, 36, 66, 121, 223, 415, 774]
q = 0
while full[q] < n:
    q += 1
x = 0
if kind == "fixed":
    x = rng.randint(1, n)
elif kind == "first":
    x = 1
elif kind == "last":
    x = n
print(n, q, x, w)
