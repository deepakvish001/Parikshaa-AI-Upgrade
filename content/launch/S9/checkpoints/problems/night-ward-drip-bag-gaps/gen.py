import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    if kind == "small":
        v, r, c, T = rng.randint(1, 20), rng.randint(1, 6), rng.randint(1, 8), rng.randint(1, 60)
    elif kind == "exact":
        r, c = rng.randint(1, 5), rng.randint(1, 5)
        lasts = c * rng.randint(1, 3)
        v, T = lasts * r, rng.randint(1, 50)
    elif kind == "big":
        v, r, c, T = rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(10**14, 10**15)
    elif kind == "longbag":
        v, r, c, T = rng.randint(9 * 10**8, 10**9), rng.randint(1, 3), rng.randint(9 * 10**8, 10**9), 10**15
    elif kind == "extreme":
        v, r, c, T = rng.choice([(1, 1, 1, 10**15), (1, 10**9, 10**9, 10**15), (1, 1, 10**9, 10**15 - 1), (10**9, 1, 1, 10**15), (10**9, 1, 10**9 - 1, 10**15)])
    else:
        v, r = rng.randint(1, 100), rng.randint(1, 100)
        c, T = rng.randint(1, 1000), rng.randint(10**14, 10**15)
    print(v, r, c, T)
