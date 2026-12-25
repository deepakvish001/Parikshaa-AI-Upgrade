import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind == "full" else rng.randint(0, m)
    usual = rng.randint(1, 100)
    print(n, usual)
    for _ in range(n):
        p = str(rng.randint(0, 9))
        r = str(rng.randint(0, 100))
        if kind == "free":
            r = rng.choice(["0", "0", "-", str(usual)])
        if kind == "norate":
            r = "-"
        if rng.random() < 0.3:
            p = "-"
        if rng.random() < 0.35:
            r = "-"
        print(p, r)
