import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, vals, kind = A
w = {'mix': [3, 4, 2, 2, 2, 1], 'rev': [1, 5, 1, 5, 1, 1], 'remove': [2, 5, 1, 1, 4, 1], 'couple': [2, 4, 1, 1, 1, 5], 'grow': [10, 10, 1, 1, 1, 1]}[kind]
print(q)
for _ in range(q):
    op = rng.choices([1, 2, 3, 4, 5, 6], w)[0]
    r = rng.randint(1, 2)
    v = rng.randint(1, vals) if rng.random() < 0.9 else 1000000000
    if op in (1, 2, 5):
        print(op, r, v)
    elif op == 6:
        print(op, r, 3 - r if rng.random() < 0.85 else r)
    else:
        print(op, r)
