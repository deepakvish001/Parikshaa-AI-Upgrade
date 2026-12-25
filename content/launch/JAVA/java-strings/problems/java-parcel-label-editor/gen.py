import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def w(lo, hi, abc):
    return "".join(rng.choice(abc) for _ in range(rng.randint(lo, hi)))
abc = "ab" if kind == "two" else "abcdefghijklmnopqrstuvwxyz"
a = w(1, 1 if kind == "empty" else 10, abc)
b = w(1, 1 if kind == "empty" else 10, abc)
size = {"A": len(a), "B": len(b)}
print(a)
print(b)
print(q)
for i in range(q):
    name = rng.choice("AB")
    ops = {"empty": ["drop", "drop", "drop", "add", "flip"], "grow": ["add", "add", "add", "add", "flip"]}.get(kind, ["add", "drop", "flip"])
    op = rng.choice(ops)
    n = size[name]
    pos = rng.choice([-1, 0, n - 1, n, n + 1, rng.randint(0, n)])
    pos = max(-5, pos)
    if op == "add":
        piece = w(1, 5, abc)
        print("add", name, pos, piece)
        if 0 <= pos <= n:
            size[name] += len(piece)
    elif op == "drop":
        print("drop", name, pos)
        if 0 <= pos < n:
            size[name] -= 1
    else:
        print("flip", name)
