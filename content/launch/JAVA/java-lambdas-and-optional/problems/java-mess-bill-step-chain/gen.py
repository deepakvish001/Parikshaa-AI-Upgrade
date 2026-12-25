import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
size = 0
for i in range(q):
    r = rng.random()
    if kind == "deep":
        cmd = "push" if i < min(100, q - 40) else "bill"
    elif r < 0.45:
        cmd = "push"
    elif r < (0.75 if kind == "popping" else 0.55):
        cmd = "pop"
    else:
        cmd = "bill"
    if cmd == "push" and size == 100:
        cmd = "bill"
    if cmd == "push":
        size += 1
        if kind == "adds":
            k = "add"
        elif kind == "low":
            k = rng.choice(["off", "off", "add", "half"])
        else:
            k = rng.choice(["add", "off", "half", "cap"])
        top = 1000 if kind in ("deep", "big", "adds") else 20
        print("push", k, rng.randint(0, top))
    elif cmd == "pop":
        size = max(0, size - 1)
        print("pop")
    else:
        print("bill", rng.randint(0, 100000 if kind in ("deep", "big") else 40))
