import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
base = ["asha", "ravi", "om"]
def name():
    if kind == "long":
        return "".join(rng.choice("abcdefghijkl") for _ in range(10))
    s = "asha" if kind == "allsame" else rng.choice(base)
    return "".join(c.upper() if rng.random() < 0.4 else c for c in s)
top = 1 if kind in ("allsame", "onecls") else 3
print(n, q)
for _ in range(n):
    print(name(), rng.randint(1, top), "".join(rng.choice("0123456789") for _ in range(10)))
for _ in range(q):
    op = "C" if kind == "allsame" and rng.random() < 0.6 else rng.choice("EEECFPT" if kind != "promote" else "EPPCF")
    i = rng.randint(1, n)
    j = i if rng.random() < 0.15 else rng.randint(1, n)
    if op in "ET":
        print(op, i, j)
    else:
        print(op, i)
