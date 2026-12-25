import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, t, kind = A[1], A[2], A[3]
print(q)
for _ in range(q):
    tries = t if kind in ("fail", "last", "throw", "big") else rng.randint(1, t)
    base = 1000 if kind == "big" else rng.randint(1, 20)
    if kind in ("fail", "big"):
        codes = "F" * tries
    elif kind == "last":
        codes = "".join(rng.choice("FT") for _ in range(tries - 1)) + "O"
    elif kind == "throw":
        codes = "T" * tries
    else:
        codes = "".join(rng.choice("OFFFTTX") for _ in range(tries))
    print(tries, base, codes)
