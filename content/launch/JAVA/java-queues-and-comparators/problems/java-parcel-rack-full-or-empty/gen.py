import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["asha", "bala", "chitra", "dev", "esha", "firoz", "gita", "hari"]
c1, c2 = rng.randint(1, 3), rng.randint(1, 3)
if kind == "big":
    c1 = c2 = 5000
if kind == "mid":
    c1, c2 = 100, 7
print(c1, c2, q)
for i in range(q):
    r = rng.randint(1, 2)
    x = rng.randint(1, 100)
    fill = 80 if kind == "fill" else 15 if kind == "drain" else 45
    if kind in ("big", "mid"):
        fill = 75 if i < q // 2 else 20
    if x <= fill:
        print(rng.choice(["add", "offer"]), r, rng.choice(words))
    else:
        print(rng.choice(["remove", "poll", "element", "peek"]), r)
