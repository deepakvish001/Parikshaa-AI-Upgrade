import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, letters = A[1], "KDL"[:A[2]]
run = A[3]
out = []
while len(out) < n:
    ch = rng.choice(letters)
    out += [ch] * rng.randint(1, run)
print("".join(out[:n]))
