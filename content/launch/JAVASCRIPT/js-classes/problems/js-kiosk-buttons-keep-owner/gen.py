import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    t = "K" if kind == "plain" else "P" if kind == "vip" else rng.choice("KP")
    s = {"empty": 0, "big": 1000}.get(kind, rng.randint(0, 30))
    print(t, "".join(rng.choice("abc") for _ in range(3)), s)
made = 0
top = 1000 if kind == "big" else 12
for i in range(q):
    op = rng.choice(["take", "press", "press", "borrow", "direct", "each"])
    j = rng.randint(1, n)
    m = rng.choice(["sell", "sell", "refund", "report"])
    if op in ("press", "borrow") and made == 0:
        op = "take"
    if op == "take":
        made += 1
        print(op, j, m)
    elif op == "press":
        print(op, rng.randint(1, made), rng.randint(1, top))
    elif op == "borrow":
        print(op, rng.randint(1, made), j, rng.randint(1, top))
    elif op == "direct":
        print(op, j, m, rng.randint(1, top))
    else:
        c = rng.randint(1, 5)
        print(op, j, c, *[rng.randint(1, top) for _ in range(c)])
