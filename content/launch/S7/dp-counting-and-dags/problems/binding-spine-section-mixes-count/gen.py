import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, n, top = A[1], A[2], A[3]
print(w, n)
if top == 0:
    pool = list(range(1, n + 1))
    rng.shuffle(pool)
else:
    pool = rng.sample(range(1, top + 1), n)
print(*pool)
