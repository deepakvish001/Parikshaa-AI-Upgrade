import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
r = random.Random(A[0])
q = A[1]
kind = A[2]
all_k = ["toy", "shelf", "num", "str", "nil", "fn", "box", "bare"]
pool = {"mix": all_k, "returns": ["num", "str", "nil", "fn", "box", "toy"], "shelf": ["shelf", "shelf", "toy"], "plain": ["toy", "bare", "box"], "zero": ["num", "nil", "shelf", "fn"]}[kind]
tags = ["".join(r.choice("abcdef") for _ in range(r.randint(1, 6))) for _ in range(3 if q < 30 else 40)]
print(q)
for i in range(q):
    k = r.randint(0, 5)
    vals = [0] * k if kind == "zero" else [r.randint(-1000, 1000) for _ in range(k)]
    print(" ".join(map(str, [r.choice(pool), r.choice(tags), k] + vals)))
