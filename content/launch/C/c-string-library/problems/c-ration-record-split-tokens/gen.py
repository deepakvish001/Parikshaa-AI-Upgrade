import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
def name():
    return "".join(rng.choice("abdlrt") for _ in range(rng.randint(1, 10 if kind == "long" else 3)))
def num():
    if kind in ("long", "rich"):
        return str(rng.randint(990, 1000))
    return str(rng.randint(1, 4))
def sep():
    return rng.choice([",", " ", ",", ", ", " ,, "])
def entry():
    r = rng.randint(1, 10)
    if r == 1:
        return rng.choice(["", " ", ",", " , "])
    k = 3
    if r == 2:
        k = rng.choice([1, 2, 4, 5])
    if kind == "rich":
        k = 3
    f = [name()] + [num() for _ in range(k - 1)]
    out = f[0]
    for x in f[1:]:
        out += sep() + x
    return rng.choice(["", " ", ","]) + out + rng.choice(["", " ", ","])
print(t)
for _ in range(t):
    if kind == "spaces":
        s = "a" + " " * (size - 5) + "2 3;"
    else:
        parts = []
        length = 0
        limit = rng.randint(1, size) if t > 1 else size
        while length < limit:
            e = entry()
            if length + len(e) + 1 > size:
                break
            parts.append(e)
            length += len(e) + 1
        s = ";".join(parts)
    print(s.strip(" ") or "x")
