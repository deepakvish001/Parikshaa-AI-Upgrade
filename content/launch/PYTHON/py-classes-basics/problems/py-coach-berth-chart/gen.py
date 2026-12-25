import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
high = {"tiny": 4, "full": 80, "mix": 12}.get(kind, 80)
print(q)
for n in range(q):
    c = rng.choice("AB") if kind != "one" else "A"
    if kind == "full" and n < 160:
        print("book", "AB"[n // 80 % 2], (n % 80) * 37 % 80 + 1)
        continue
    op = rng.choice(["book", "book", "book", "cancel", "has", "len", "get", "get", "all"])
    if op in ("len", "all"):
        print(op, c)
    elif op == "get":
        m = high + 1 if kind != "full" else 100
        print(op, c, rng.randint(-m, m) if rng.random() < 0.6 else rng.choice([0, -1, 1, -2]))
    else:
        print(op, c, rng.randint(1, high))
