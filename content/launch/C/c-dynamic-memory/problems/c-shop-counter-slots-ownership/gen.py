import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
w = {"mix": [4, 3, 3], "move": [3, 1, 6], "remove": [4, 5, 1], "put": [8, 1, 1]}[kind if kind in ("mix", "move", "remove", "put") else "mix"]
for i in range(q):
    k = rng.choices([1, 2, 3], w)[0]
    s = rng.randint(1, m)
    if k == 1:
        print(1, s, 1000000 if kind == "put" else rng.randint(1, 9))
    elif k == 2:
        print(2, s)
    else:
        print(3, s, rng.randint(1, m))
