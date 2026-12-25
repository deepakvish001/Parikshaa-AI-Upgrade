import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, q, kind = A[1], A[2], A[3]
if kind == "big":
    have = rng.randint(3000000000, 4000000000)
elif kind == "empty":
    have = 0
else:
    have = rng.randint(0, top)
print(have, q)
for _ in range(q):
    if kind == "returns":
        o = -rng.randint(0, top)
    elif kind == "full":
        o = -rng.randint(1000000000, 2000000000)
    elif kind == "big":
        o = rng.randint(-2000000000, 2000000000)
    else:
        o = rng.randint(-top, top)
    print(max(-2000000000, min(2000000000, o)))
