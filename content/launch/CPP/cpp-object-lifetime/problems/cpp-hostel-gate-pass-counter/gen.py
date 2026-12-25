import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
w = {"issue": [1], "dup": [2, 2, 2, 3], "tear": [3, 3, 1], "churn": [1, 3]}.get(kind, [1, 2, 3])
print(q)
size = 0
for t in range(q):
    k = rng.choice(w)
    if size == 0 or (kind == "dup" and t < 2):
        k = 1
    if k == 1:
        print(1)
        size += 1
    else:
        print(k, rng.randint(1, size))
        size += 1 if k == 2 else -1
