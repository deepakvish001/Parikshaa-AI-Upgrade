import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, r, kind = A[1], A[2], A[3]
print(s, r)
for i in range(r):
    if kind == "all":
        b, d = 1, s
    elif kind == "hop":
        b = rng.randint(1, s)
        d = b
    elif kind == "relay":
        b = i % s + 1
        d = min(s, b + 1)
    elif kind == "late":
        b = rng.randint((s + 1) // 2, s)
        d = rng.randint(b, s)
    elif kind == "early":
        b = 1
        d = rng.randint(1, s)
    else:
        b = rng.randint(1, s)
        d = rng.randint(b, s)
    v = 10**6 if kind == "all" else rng.randint(1, 100)
    print(b, d, v)
