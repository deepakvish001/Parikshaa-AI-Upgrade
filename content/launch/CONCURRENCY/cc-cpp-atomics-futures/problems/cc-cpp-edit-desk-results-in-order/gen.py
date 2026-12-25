import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
r = A[1]
top = A[2]
print(r)
for t in range(r):
    w = rng.randint(1, 6)
    m = rng.randint(0, top)
    if kind == "single":
        w = 1
    elif kind in ("full", "fail"):
        w, m = 6, top
    elif kind == "few":
        w = 6
        m = rng.randint(0, 5)
    elif kind == "queue":
        w = rng.randint(2, 3)
        m = top
    v = []
    for i in range(m):
        if kind == "fail":
            v.append(rng.choice([-1, -2]))
        elif kind == "full":
            v.append(10**9)
        elif kind == "good":
            v.append(rng.randint(0, 30))
        else:
            v.append(rng.choice([-2, -1, rng.randint(0, 30), rng.randint(0, 30), rng.randint(0, 10**9)]))
    print(w, m, *v)
