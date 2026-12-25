import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(q):
    if kind == "wide":
        op = "T" if i % 3 else rng.choice("SCT")
        if i % 1000 == 999:
            print("?", rng.randrange(n))
        else:
            print(op, rng.randint(0, min(5, n - 1)), n - 1 - rng.randint(0, min(5, n - 1)))
        continue
    op = rng.choice("SCT??")
    if op == "?":
        print("?", rng.randrange(n))
        continue
    if kind == "edges":
        marks = [x for x in (0, 1, 30, 31, 32, 33, 62, 63, 64, 95, 96, n - 1) if x < n]
        a, b = rng.choice(marks), rng.choice(marks)
    elif kind == "point":
        a = b = rng.randrange(n)
    else:
        a, b = rng.randrange(n), rng.randrange(n)
    print(op, min(a, b), max(a, b))
