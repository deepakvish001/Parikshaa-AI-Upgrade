import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

limit, q, kind = A[1], A[2], A[3]
print(limit, q)
issued = 0
for i in range(q):
    if kind == "drain":
        r = 1 if i < q // 2 else 2
    elif kind == "leave":
        r = rng.choices([1, 2, 3, 4, 5], [5, 2, 6, 1, 1])[0]
    elif kind == "full":
        r = rng.choices([1, 2, 3, 4, 5], [8, 1, 2, 1, 1])[0]
    else:
        r = rng.choices([1, 2, 3, 4, 5], [4, 3, 2, 1, 2])[0]
    if r == 1:
        issued += 1
    if r in (3, 5):
        if kind == "leave" and rng.randint(1, 3) == 1:
            t = issued
        elif rng.randint(1, 10) == 1:
            t = rng.choice([0, -1, issued + 1, 10**9, -10**9])
        else:
            t = rng.randint(1, max(1, issued))
        print(r, t)
    else:
        print(r)
