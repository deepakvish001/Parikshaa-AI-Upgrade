import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind in ("big", "close")
print(n, q)
for i in range(n):
    if kind == "close":
        b = rng.randint(999990, 1000000)
        r = b - rng.randint(0, 2)
    else:
        b = rng.randint(0, 1000000 if big else 4)
        r = rng.randint(0, 1000000 if big else 8) if b else 0
        if kind == "zero" and rng.random() < 0.5:
            r, b = 0, 0
        if kind == "tie":
            b = rng.randint(1, 3)
            r = b * 2
    print("p" + str(i + 1), r, b)
for k in range(q):
    c = rng.choice("sbffv")
    if k == q - 1:
        c = "f"
    i, j = rng.randint(1, n), rng.randint(1, n)
    if c == "s":
        print(c, i)
    elif c == "b":
        print(c, i, rng.randint(0, 6))
    else:
        print(c, i, j)
