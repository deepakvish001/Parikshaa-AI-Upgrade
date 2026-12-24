import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, letters = A[1], A[2]
n = rng.randint(1, top)
m = rng.randint(1, top)
if A[0] >= 40:
    n = m = top
abc = "abcdefgh"[:letters]
print("".join(rng.choice(abc) for _ in range(n)))
print("".join(rng.choice(abc) for _ in range(m)))
print(rng.randint(1, 9), rng.randint(1, 9), rng.randint(1, 4))
