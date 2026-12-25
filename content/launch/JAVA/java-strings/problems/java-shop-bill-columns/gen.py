import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    c = "A" if kind == "onlyA" else "B" if kind == "onlyB" else rng.choice("AB")
    top = 15 if kind != "short" else 4
    item = "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, top)))
    if kind == "big":
        qty, paise = rng.randint(900, 999), rng.randint(90000, 100000)
    elif kind == "tiny":
        qty, paise = rng.randint(1, 2), rng.randint(1, 12)
    else:
        qty, paise = rng.randint(1, 999), rng.randint(1, 100000)
    print(c, item, qty, paise)
