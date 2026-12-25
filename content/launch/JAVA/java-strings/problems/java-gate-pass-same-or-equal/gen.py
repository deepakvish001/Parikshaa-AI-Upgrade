import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
alpha = {"long": "abcXYZ019"}.get(kind, "abAB1")
print(q)


def word():
    n = 12 if kind == "long" else rng.randint(1, 3)
    return "".join(rng.choice(alpha) for _ in range(n))


for _ in range(q):
    way = rng.choice(["typed", "share", "copy", "pool"]) if kind in ("mix", "long", "case") else kind
    x = word()
    if way in ("share", "copy"):
        print(way, x)
        continue
    r = rng.randint(1, 3)
    y = x if r == 1 else (x.swapcase() if r == 2 or kind == "case" else word())
    print(way, x, y)
