import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
print(k, q)
pool = {"six": [6], "dot": [0], "out": [-1], "four": [4, 6], "low": [1, 2, 3]}.get(kind, [-1, 0, 1, 2, 3, 4, 5, 6])
for i in range(q):
    s = i % k + 1 if kind in ("six", "four", "low") else 1 if kind == "one" else rng.randint(1, k)
    print(s, rng.choice(pool))
