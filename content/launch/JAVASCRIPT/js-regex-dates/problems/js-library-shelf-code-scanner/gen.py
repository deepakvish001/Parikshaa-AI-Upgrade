import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, kind = A[1], A[2], A[3]


def text():
    s = ""
    while len(s) < size:
        code = rng.choice(["CS", "MA", "AB"]) + "".join(rng.choice("0123456789") for _ in range(3))
        if kind == "codes":
            s += code + rng.choice([" ", ",", "-"])
        elif kind == "glued":
            s += rng.choice(["", "X", "7", "a", " "]) + code + rng.choice(["", "Y", "1", "b", " "])
        elif kind == "none":
            s += rng.choice(["A1", " ", "CSE", "12", ","])
        else:
            s += rng.choice([code, code, " ", " ", "-", "A", "9", "x", "ABC123", "cs101"])
    return s[:size].strip()


a, b = text(), text()
print(a)
print(b)
print(q)
for _ in range(q):
    name = rng.choice("AB")
    length = len(a if name == "A" else b)
    if rng.randint(1, 4) == 1:
        print(name, "seek", rng.randint(0, length))
    else:
        print(name, "next")
