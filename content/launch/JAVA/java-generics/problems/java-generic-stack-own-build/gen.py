import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "john", "zoya", "kiran"]
weights = {"push": (8, 1, 1), "take": (2, 6, 1), "look": (4, 1, 6)}.get(kind, (4, 3, 3))
print(q)
np = nw = 0
for i in range(q):
    act = rng.choices("ptl", weights)[0]
    side = "P" if kind == "plates" else rng.choice("PW")
    if kind == "deep" and i < q * 3 // 4:
        act = "p"
    if act == "p":
        if side == "P":
            np += 1
            print("P", rng.choice([0, 10 ** 9, rng.randint(1, 500)]))
        else:
            nw += 1
            print("W", rng.choice(names))
    elif rng.random() < 0.1:
        print("S")
    elif act == "t":
        if side == "P":
            np = max(0, np - 1)
        else:
            nw = max(0, nw - 1)
        print("T" + side)
    else:
        size = np if side == "P" else nw
        d = rng.choice([1, max(1, size), size + 1, rng.randint(1, max(1, size))])
        print("L" + side, min(d, 20000))
