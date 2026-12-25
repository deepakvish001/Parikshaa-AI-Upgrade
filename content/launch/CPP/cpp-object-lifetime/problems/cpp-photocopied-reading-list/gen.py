import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, xmax, kind = A[1], A[2], A[3]
w = {"copies": [1, 4], "adds": [2, 2, 2, 3, 1], "deep": [4, 4, 2], "looks": [3, 2]}.get(kind, [1, 2, 3, 4])
print(q)
for _ in range(q):
    k = rng.choice(w)
    if k == 3:
        print(k)
    else:
        print(k, xmax if kind == "deep" else rng.randint(1, xmax))
