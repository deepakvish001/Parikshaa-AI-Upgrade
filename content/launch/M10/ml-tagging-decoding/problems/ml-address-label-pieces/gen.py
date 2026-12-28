import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
types = ["HOUSE", "STREET", "CITY", "PIN"]
if kind == "two":
    types = types[:2]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "long") else rng.randint(1, n)
    glue = {"glue": 0.7, "flat": 0.0}.get(kind, 0.4)
    pieces, tags = [], []
    for i in range(m):
        p = "".join(rng.choice("abdeghiklmnoprstu0123456789") for _ in range(rng.randint(1, 4)))
        if i and rng.random() < glue:
            p = "##" + p
        pieces.append(p)
        r = rng.random()
        if kind == "long":
            tags.append("I-CITY" if i % 9973 else "B-CITY")
        elif r < 0.25:
            tags.append("O")
        elif r < 0.45:
            tags.append("B-" + rng.choice(types))
        elif i and tags[-1] != "O" and r < 0.8:
            tags.append("I-" + tags[-1][2:])
        else:
            tags.append("I-" + rng.choice(types))
    out += [str(m), " ".join(pieces), " ".join(tags)]
print("\n".join(out))
