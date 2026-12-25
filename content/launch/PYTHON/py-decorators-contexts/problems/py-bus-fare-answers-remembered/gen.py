import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
top = 6 if kind in ("small", "swap", "zero", "closed") else 300
ab = 3 if kind in ("small", "swap", "zero") else 100
last = None
for i in range(q):
    t = {"ways": "W", "fare": "F", "swap": "F", "zero": rng.choice("FW"), "closed": "B"}.get(kind) or rng.choice("WFB")
    if t == "F":
        a, b = rng.randint(0, ab), rng.randint(0, ab)
        if kind == "zero":
            b = a
        if kind == "swap" and last and i % 2:
            a, b = last[1], last[0]
        last = (a, b)
        print("F", a, b)
    elif t == "B":
        print("B", rng.choice([3, 10, 17, 4]) if kind == "closed" else rng.randint(0, top))
    else:
        print("W", rng.choice([4, 9, 14, 19]) if kind == "zero" else 300 if kind == "ways" and i == 0 else rng.randint(0, top))
