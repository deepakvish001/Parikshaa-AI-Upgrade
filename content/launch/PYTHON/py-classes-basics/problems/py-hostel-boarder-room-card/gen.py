import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
rooms = {"few": 3, "one": 1}.get(kind, 999)
print(n, q)
for _ in range(n):
    name = "".join(rng.choice("abc" if kind == "few" else "abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, 10 if kind == "long" else 3)))
    print(name, rng.randint(1, rooms))
for _ in range(q):
    op = "M" if kind == "moves" else "S" if kind == "swap" else rng.choice("MMSP")
    i = rng.randint(1, n)
    if op == "M":
        print("M", i, rng.randint(1, rooms))
    elif op == "S":
        print("S", i, rng.randint(1, n))
    else:
        print("P", i)
