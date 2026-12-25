import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
INT = 2147483647
def num():
    return rng.choice([INT, -INT - 1, 0, -1]) if kind == "big" else rng.randint(-9, 9)
def name():
    k = 51 if kind == "long" else rng.randint(1, 3 if kind != "big" else 51)
    return "".join(rng.choice("abc") for _ in range(k))
print(q)
if kind in ("boxes", "copies", "tall"):
    for i in range(q):
        if i == 0:
            print("b a 1")
        elif kind == "boxes":
            print("b", rng.choice("abc"), 1)
        elif kind == "copies":
            print("E")
        else:
            print(rng.choice(["E", "E", "E", "E", "E", "E", "D", "p 1", "t"]))
else:
    w = {"pop": [2, 2, 6, 6, 1, 1, 1], "push": [6, 6, 1, 1, 2, 2, 1], "long": [1, 8, 0, 1, 0, 2, 1]}.get(kind, [3, 3, 2, 2, 2, 2, 2])
    for _ in range(q):
        c = rng.choices("pbPBDEt", weights=w)[0]
        if c == "p":
            print("p", num())
        elif c == "b":
            print("b", name(), num())
        else:
            print(c)
