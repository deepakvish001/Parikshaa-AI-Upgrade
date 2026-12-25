import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, q, kind = A[1], A[2], A[3]
names = ["principal", "rate", "interest", "deposit", "bonus", "note", "_pin", "_log"]
top = 1000
print(rng.randint(0, top), rng.randint(0, 100), rng.randint(0, 9999), b, q)
for _ in range(q):
    w = 0 if kind == "view" else rng.randint(1, b) if kind == "books" else rng.randint(0, b)
    op = rng.choice(["read", "read", "write", "write", "has", "del", "keys"])
    name = rng.choice(names)
    if kind == "private" and rng.randint(1, 100) <= 70:
        name = rng.choice(["_pin", "_log"])
    if kind == "money" and rng.randint(1, 100) <= 80:
        op = rng.choice(["read", "write"])
        name = rng.choice(["principal", "interest", "deposit", "rate"])
    if op == "keys":
        print(op, w)
        continue
    if op == "del" and w == 0 and name not in ("bonus", "note", "_pin", "_log"):
        name = rng.choice(["bonus", "note", "_pin", "_log"])
    if op == "write":
        print(op, w, name, rng.choice([0, top, rng.randint(0, top)]))
    else:
        print(op, w, name)
