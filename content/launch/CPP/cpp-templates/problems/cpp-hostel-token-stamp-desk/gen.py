import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
ops = {"plain": [1, 2, 3, 9], "pointer": [5, 7, 9], "window": [1, 8, 9], "other": [6, 7, 9], "lost": [5, 7, 1, 2, 9], "empty": [4, 9, 4, 1]}.get(kind, [1, 2, 3, 4, 5, 6, 7, 8, 9])
for i in range(q):
    op = 9 if i == q - 1 and kind != "plain" else rng.choice(ops)
    if op == 5:
        if kind == "lost":
            print(5, int(rng.random() < 0.15), int(rng.random() < 0.15))
        else:
            print(5, rng.randint(0, 1), rng.randint(0, 1))
    elif op == 7:
        print(7, int(rng.random() < 0.15) if kind == "lost" else rng.randint(0, 1))
    else:
        print(op)
