import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, kind = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "few_letters":
    letters = "ab"
print(r, c, q)
for _ in range(r):
    print("".join(rng.choice(letters) for _ in range(c)))
h, w = r, c
for k in range(q):
    if kind == "turns":
        op = "T" if rng.random() < 0.9 else rng.choice("RC")
    elif kind == "swaps":
        op = rng.choice("RC")
    elif kind == "alternate":
        op = "T" if k % 2 == 0 else ("C" if w >= h else "R")
    elif kind == "turn_first":
        op = "T" if k == 0 else rng.choice("RC")
    else:
        op = rng.choice("TRC")
    if op == "T":
        print("T")
        h, w = w, h
        continue
    size = h if op == "R" else w
    if kind == "ends":
        x, y = rng.choice([(1, size), (1, min(2, size)), (size, size)])
    else:
        x, y = rng.randint(1, size), rng.randint(1, size)
    print(op, x, y)
