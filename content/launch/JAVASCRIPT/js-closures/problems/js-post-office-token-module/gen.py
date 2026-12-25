import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, cap, q, kind = A[1], A[2], A[3], A[4]
ops = {"mix": "bbbsslx", "full": "bbbbbbsl", "empty": "sssbl", "tamper": "bbxxsl", "book": "bbbbl"}[kind]
print(k, cap, q)
for _ in range(q):
    op = rng.choice(ops)
    c = rng.randint(1, k)
    if op == "b":
        print(op, c, rng.randint(1, 1000 if q > 100 else 9))
    elif op == "x":
        print(op, c, rng.randint(0, 1000))
    else:
        print(op, c)
