import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, d, T, kind, top = A[1], A[2], A[3], A[4], A[5], A[6]
kinds = []
for _ in range(p):
    size = rng.randint(1, 60 if T > 200 else 8)
    if kind == "rare":
        s = ["O"] * 59 + ["X"]
        rng.shuffle(s)
    elif kind == "long":
        shut = rng.randint(3, 40 if T > 200 else 6)
        s = ["X"] * shut + ["O"] * rng.randint(1, min(19, shut + 2))
        turn = rng.randrange(len(s))
        s = s[turn:] + s[:turn]
    elif kind == "open":
        s = ["O"]
    else:
        s = [rng.choice("OX") for _ in range(size)]
        s[rng.randrange(size)] = "O"
    kinds.append("".join(s))
print(n, p, d, T)
for s in kinds:
    print(s)
for i in range(n):
    a = rng.randint(1, top)
    b = rng.randint(1, top)
    print(a, b, rng.randint(1, p))
