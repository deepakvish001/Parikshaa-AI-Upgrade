import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
pool = {"few": 3, "mid": 8}.get(kind, max(3, q // 3))
top = {"flat": 1, "two": 2, "wide": 10 ** 9, "big": 10 ** 9}.get(kind, 3)
ids = rng.sample(range(1, 10 ** 9), pool) if kind in ("wide", "big") else list(range(1, pool + 1))
for i in range(q):
    r = rng.randint(1, 100)
    who = rng.choice(ids)
    level = rng.randint(1, top)
    add, ch, lv = 40, 30, 10
    if kind == "change":
        add, ch, lv = 20, 60, 5
    if kind == "big":
        add, ch, lv = 55, 20, 10
    if r <= add or i == 0:
        print("A", who, level)
    elif r <= add + ch:
        print("C", who, level)
    elif r <= add + ch + lv:
        print("L", who)
    else:
        print("N")
