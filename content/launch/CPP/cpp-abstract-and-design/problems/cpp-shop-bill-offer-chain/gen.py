import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**6 if kind == "big" else 10
print(n, q)
price = [top if kind == "big" else rng.randint(1, top) for _ in range(n)]
print(*price)
made = 0
alive = []
for t in range(q):
    op = rng.choices(["free", "pct", "flat", "drop", "used", "bill"], [2, 2, 3, 2, 3, 8])[0]
    if op in ("free", "pct", "flat") and len(alive) >= (50 if kind != "few" else 3):
        op = "bill"
    if op in ("free", "pct", "flat"):
        made += 1
        alive.append(made)
        if op == "free":
            print("free", rng.randint(1, n), rng.randint(2, 3 if kind != "big" else 100))
        elif op == "pct":
            print("pct", rng.choice([0, 1, 10, 33, 50, 99, 100]) if kind != "big" else rng.randint(0, 3))
        elif kind == "big":
            print("flat", rng.choice([0, 10**9, 10**12]), rng.choice([1, 10**6, 10**12 if rng.random() < 0.1 else 5]))
        else:
            print("flat", rng.randint(0, 6) * 10, rng.randint(0, 20))
    elif op in ("drop", "used"):
        i = rng.choice(alive) if alive and rng.random() < 0.8 else rng.randint(1, made + 2)
        print(op, i)
        if op == "drop" and i in alive:
            alive.remove(i)
    else:
        c = 20 if kind == "big" else rng.randint(0, 4)
        out = ["bill", c]
        for _ in range(c):
            out += [rng.randint(1, n), 1000 if kind == "big" else rng.randint(1, 4)]
        print(*out)
