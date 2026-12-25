import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, kind = A[1], A[2], A[3]
if kind == "rich":
    s = 100000
elif kind == "empty":
    s = 0
else:
    s = rng.randint(1, top * 3)
ks = [rng.randint(1, top) for _ in range(q)]
ws = [rng.randint(1, 2) for _ in range(q)]
if kind == "pairs":
    ws = [2] * q
if kind == "tight":
    ws = [2] * q
    s = ks[0]
if kind == "fit":
    ws = [2] * q
    s = min(100000, sum(w * k for w, k in zip(ws, ks)))
if kind == "single":
    ws = [1] * q
print(s, q)
for w, k in zip(ws, ks):
    print(w, k)
