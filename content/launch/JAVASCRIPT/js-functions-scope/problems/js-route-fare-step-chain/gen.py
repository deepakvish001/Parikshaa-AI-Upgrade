import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    k = rng.choice(["add", "add", "atmost", "atleast", "round"])
    if kind == "rounds":
        k = rng.choice(["round", "add"])
    if kind == "adds":
        k = "add"
    lim = 9 if kind in ("small", "rounds") else 1000
    if k == "add":
        x = rng.randint(-lim, lim)
    elif k == "round":
        x = rng.randint(1, lim)
    else:
        x = rng.randint(0, lim)
    print(k, x)
for _ in range(q):
    if kind in ("full", "adds"):
        l, r = 1, n
    elif kind == "empty":
        l = rng.randint(1, n + 1)
        r = l - 1
    else:
        l = rng.randint(1, n + 1)
        r = rng.randint(l - 1, n)
    print(l, r, rng.randint(0, 30 if kind in ("small", "rounds") else 100000))
