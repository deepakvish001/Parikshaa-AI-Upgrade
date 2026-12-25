import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
groups = {"subs": [2, 4, 7, 9, 11], "index": [5, 6, 7], "files": [8, 9, 10, 11], "args": [1, 2, 3, 4]}
print(q)
for i in range(q):
    code = rng.choice(groups[kind]) if kind in groups else rng.randint(0, 13)
    print(code, rng.randint(-20, 20) if kind != "big" else rng.choice([10 ** 9, -10 ** 9, 0]))
