import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

code, q, kind = A[1], A[2], A[3]
if code < 0:
    code = rng.randint(0, 65535)
print(code, q)
for _ in range(q):
    t = rng.choice("AWDIO")
    if kind in ("A", "D", "W"):
        t = kind
    elif kind == "flip":
        t = rng.choice("IO")
    hi = 1000 if kind in ("big", "A", "D", "W") else 9
    print(t, rng.randint(0, hi))
