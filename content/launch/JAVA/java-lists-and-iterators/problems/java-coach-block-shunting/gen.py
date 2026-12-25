import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 3 if kind == "dup" else 1000000
print(n, q)
print(*[rng.randint(1, top) for _ in range(n)])
size = n
for i in range(q):
    k = rng.choice("FBD")
    if kind == "front":
        k = "F"
    if kind == "back":
        k = "B"
    if kind in ("big", "front", "back"):
        if k == "D":
            k = "F"
        w = size // 2
        l = rng.randint(size // 4, size // 2) if size >= 4 else 1
        r = min(size, l + w)
        l = max(1, l)
    elif kind == "whole":
        l, r = 1, size
        k = rng.choice("FB")
    else:
        l = rng.randint(1, size)
        r = rng.randint(l, size)
    if k == "D" and r - l + 1 == size and i < q - 1:
        k = "F"
    print(k, l, r)
    if k == "D":
        size -= r - l + 1
