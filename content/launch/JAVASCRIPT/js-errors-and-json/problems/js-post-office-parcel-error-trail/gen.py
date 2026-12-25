import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
q, top = A[1], A[2]
def word():
    return "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 8 if kind == "long" else 4)))
print(q)
for _ in range(q):
    k = top if kind in ("deep", "long", "falsy") else rng.randint(1, top)
    d = k if kind in ("deep", "long") else rng.randint(1, k)
    if kind == "bugs":
        t = "bug"
    elif kind in ("falsy", "deep", "long"):
        t = "route"
    else:
        t = rng.choice(["ok", "route", "route", "bug"])
    if kind == "falsy":
        code = rng.choice(["0", "e"])
    else:
        code = rng.choice(["-", "-", "0", "e", "7", str(rng.randint(0, 999))])
    print(k, d, t, word(), code, *[word() for _ in range(k)])
