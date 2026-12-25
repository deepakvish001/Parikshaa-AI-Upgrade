import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, n, kind = A
w = {'mix': [4, 4, 2, 1], 'shift': [2, 7, 1, 1], 'box': [4, 1, 5, 3], 'give': [6, 2, 1, 1]}[kind]
print(n, q)
for _ in range(q):
    op = rng.choices([1, 2, 3, 4], w)[0]
    s = rng.randint(1, n)
    if op == 1:
        print(1, s, rng.randint(1, 1000000000) if rng.random() < 0.5 else rng.randint(1, 4))
    elif op == 2:
        print(2, s, rng.randint(1, n))
    else:
        print(op, s)
