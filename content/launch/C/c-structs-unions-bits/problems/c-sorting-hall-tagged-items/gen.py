import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind == "big"
gmax = 100000 if big else 1200
dmax = 100 if big else 20
rmax = 10**12 if big or kind == "money" else 2000
kinds = {"mix": "LPM", "letters": "L", "parcels": "P", "money": "M", "big": "LPM", "pack": "LLLPM", "quote": "LPM"}[kind]

def box():
    return [rng.randint(1, dmax) for _ in range(3)]

print(n, q)
for _ in range(n):
    k = rng.choice(kinds)
    if k == "L":
        print(k, rng.randint(1, gmax))
    elif k == "P":
        print(k, *box(), rng.randint(1, gmax))
    else:
        print(k, rng.randint(rmax // 2, rmax))
cmds = {"pack": "BBBFFQT", "quote": "QQQFT"}.get(kind, "FQBT")
for _ in range(q):
    c = rng.choice(cmds)
    i = rng.randint(1, n)
    if c == "T":
        print(c)
    elif c == "F":
        print(c, i)
    elif c == "Q":
        print(c, i, rng.randint(1, gmax))
    else:
        print(c, i, *box())
