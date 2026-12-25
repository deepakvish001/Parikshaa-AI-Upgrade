import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, n, kind = A
w = {'mix': [3, 4, 2], 'join': [2, 8, 1], 'leave': [3, 3, 5], 'buy': [6, 2, 1]}[kind]
print(n, q)
for i in range(q):
    op = rng.choices([1, 2, 3], w)[0]
    if kind == 'join' and i == 0:
        op = 1
    m = rng.randint(1, n)
    if op == 1:
        print(1, m, rng.randint(1, 1000000000) if rng.random() < 0.5 else rng.randint(1, 4))
    elif op == 2:
        print(2, m, rng.randint(1, n))
    else:
        print(3, m)
