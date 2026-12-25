import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
left = 19000
big = kind in ("big", "huge")


def num():
    if big:
        return 10**9 - rng.randint(0, 5)
    if kind == "zero":
        return 0
    return rng.randint(0, 9 if kind == "small" else 10**9)


def word():
    n = 10 if big else rng.randint(1, 10 if kind == "any" else 3)
    return "".join(rng.choice("abcdef") for _ in range(n))


def maybe(v):
    if kind == "null" and rng.random() < 0.7 or rng.random() < 0.2:
        return "-1" if isinstance(v, int) else "-"
    return str(v)


def length():
    global left
    if kind == "empty":
        k = rng.choice([0, 0, 1])
    elif kind == "huge":
        k = max(0, 19000 // q - 2)
    else:
        k = rng.randint(0, 4)
    k = min(k, left)
    left -= k
    return k


ops = {"big": [1, 3, 4, 6, 7, 8], "huge": [3, 4, 6, 8], "null": [4, 6, 8]}.get(kind, [1, 2, 3, 4, 5, 6, 7, 8])
for _ in range(q):
    op = rng.choice(ops)
    out = [str(op)]
    if op == 1:
        out.append(str(num()))
    elif op == 2:
        out.append(word())
    elif op in (3, 4):
        k = length()
        out.append(str(k))
        out += [str(num()) if op == 3 else maybe(num()) for _ in range(k)]
    elif op == 5:
        r = rng.randint(0, 3)
        left -= r
        out.append(str(r))
        for _ in range(r):
            k = length()
            out.append(str(k))
            out += [word() for _ in range(k)]
    elif op == 6:
        k = length()
        out.append(str(k))
        out += [str(num()) for _ in range(k)]
        out.append(maybe(word()))
    elif op == 7:
        k = length()
        out.append(str(k))
        for _ in range(k):
            out += [word(), str(num())]
    else:
        if kind == "null" and rng.random() < 0.6:
            out.append("-1")
        else:
            k = length()
            out.append(str(k))
            out += [str(num()) for _ in range(k)]
    print(" ".join(out))
