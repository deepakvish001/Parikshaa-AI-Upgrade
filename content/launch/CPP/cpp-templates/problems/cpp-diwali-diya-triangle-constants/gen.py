import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
LIM = {(1, 1): 65535, (1, 2): 1400000000, (2, 1): 2000000000, (2, 2): 10**18}
print(q)
for _ in range(q):
    op, t = rng.randint(1, 2), rng.randint(1, 2)
    if kind == "int":
        t = 1
    if kind == "long":
        t = 2
    hi = LIM[(op, t)]
    if kind == "small":
        v = rng.randint(0, 40)
    elif kind == "top":
        v = hi - rng.randint(0, 3)
    elif kind == "exact":
        r = rng.randint(1, 65535 if t == 1 else 1400000000)
        if op == 1:
            v = r
        else:
            v = min(hi, r * (r + 1) // 2 - rng.randint(0, 1))
    else:
        v = rng.randint(0, hi)
    print(op, t, v)
