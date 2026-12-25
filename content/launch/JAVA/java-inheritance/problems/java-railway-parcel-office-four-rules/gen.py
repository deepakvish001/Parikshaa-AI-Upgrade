import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind in ("big", "sums", "far")
print(q)
for i in range(q):
    if kind in ("sums", "far"):
        op = "v" if i < q // 2 else "l"
    else:
        op = "l" if i == q - 1 else rng.choice({"rates": "vrrxxz", "asks": "vvlll", "seals": "rxzzv", "ship": "vvvvl"}.get(kind, "vvvvlrxz"))
    o = {"plain": "O", "express": "E", "sums": "E", "far": "O"}.get(kind, rng.choice("OE"))
    if op == "v":
        s = {"held": "H", "fragile": "F"}.get(kind, rng.choice("PFH"))
        w = 1000 if big else rng.randint(1, 6)
        if s == "P":
            print("v", o, s, w)
        else:
            print("v", o, s, w, rng.randint(1, 10 if big else 3))
    elif op == "l":
        k = 60000 if kind == "sums" else q // 4 if kind == "far" else rng.randint(1, q if kind == "asks" else 4)
        print("l", o, k)
    elif op == "r":
        print("r", o, rng.randint(0, 1000 if big else 9))
    elif op == "x":
        print("x", rng.randint(0, 1000 if big else 9))
    else:
        print("z")
