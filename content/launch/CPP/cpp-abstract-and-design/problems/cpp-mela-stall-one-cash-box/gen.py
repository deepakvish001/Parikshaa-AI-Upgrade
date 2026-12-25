import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
top = 5 if kind == "tiny" else 10**9 if kind == "big" else 100
print(m, q)
print(*[top if kind == "big" else 0 if kind == "zero" else rng.randint(0, top) for _ in range(m)])
for _ in range(q):
    i = rng.randint(1, m if kind != "same" else 1)
    op = rng.choice("sgc")
    if op == "s":
        if kind == "big":
            print("s", i, 10**6, 1000)
        else:
            print("s", i, rng.randint(1, min(top, 100)), rng.randint(1, 3))
    elif op == "g":
        print("g", i, rng.randint(0, top), top if kind == "big" else rng.randint(0, 2 * top))
    else:
        print("c", i)
