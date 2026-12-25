import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 10 ** 9
print(q)
shot = 0
top = {"flat": 0, "two": 1, "wide": big, "big": big, "high": big}.get(kind, 4)
for i in range(q):
    r = rng.randint(1, 100)
    s, x = 50, 20
    if kind == "scrap":
        s, x = 40, 45
    if kind == "rate":
        s, x = 30, 5
    if kind in ("big", "high"):
        s, x = 60, 20
    v = rng.randint(top - 3, top) if kind == "high" else rng.randint(0, top)
    if r <= s or shot == 0:
        shot += 1
        print("S", v)
    else:
        take = rng.randint(1, min(30000, shot + 1))
        if kind == "old":
            take = rng.randint(1, min(3, shot))
        if r <= s + x:
            print("X", take)
        else:
            print("R", take, v)
