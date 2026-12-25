import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
LO, HI = -2147483648, 2147483647
ids = set()
while len(ids) < n:
    ids.add(rng.randint(1, 3 * n if kind != "bigid" else 1000000000))
ids = list(ids)
rng.shuffle(ids)
print(n)
for i in ids:
    if kind == "small":
        b = rng.randint(-3, 3)
    elif kind == "ends":
        b = rng.choice([LO, LO + 1, -1, 0, 1, HI - 1, HI])
    elif kind == "far":
        b = rng.choice([rng.randint(LO, LO + 50), rng.randint(HI - 50, HI)])
    elif kind == "same":
        b = 7
    else:
        b = rng.randint(LO, HI)
    print(i, b)
