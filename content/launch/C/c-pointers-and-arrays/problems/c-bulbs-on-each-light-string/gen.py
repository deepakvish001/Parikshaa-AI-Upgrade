import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
left = 20000
for i in range(t):
    if kind == "full":
        c = min(1000, left)
    elif kind == "tiny":
        c = rng.randint(0, 2)
    elif kind == "two":
        c = 2
    else:
        c = min(rng.randint(0, hi), left)
    left -= c
    if kind == "big":
        print(c, *[1000000000] * c)
    elif kind == "zero":
        print(c, *[0] * c)
    else:
        print(c, *[rng.randint(0, 9 if kind != "full" else 1000000000) for _ in range(c)])
