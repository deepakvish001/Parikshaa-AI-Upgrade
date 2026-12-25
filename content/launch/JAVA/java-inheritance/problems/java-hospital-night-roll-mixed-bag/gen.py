import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind in ("big", "totals")
top = 1000 if big else 8

def item():
    k = {"staff": "NSD", "senior": "S", "doctors": "D", "numbers": "I", "empty": "ZPW", "big": "S", "off": "DP"}.get(kind, "NSDIWPZ")
    k = rng.choice(k)
    v = lambda: 1000 if kind == "big" else rng.randint(0, top)
    if k == "N":
        return "N %d" % v()
    if k == "S":
        return "S %d %d" % (v(), v())
    if k == "D":
        return "D %d %d" % (0 if kind == "off" else rng.randint(0, 1), v())
    if k == "I":
        return "I %d" % rng.randint(-1000000 if big else -8, 1000000 if big else 8)
    if k == "W":
        return "W " + "".join(rng.choice("abcxyz") for _ in range(rng.randint(1, 10)))
    return k

print(n, q)
for _ in range(n):
    print(item())
for i in range(q):
    if kind == "totals":
        op = "t" if i % 2 else "r"
    else:
        op = "t" if i == q - 1 else rng.choice("rpt")
    if op == "t":
        print("t")
    elif op == "p":
        print("p", rng.randint(1, n))
    else:
        print("r", rng.randint(1, n), item())
