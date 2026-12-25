import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]


def word():
    if kind == "tiny":
        return rng.choice(["a", "b", "ab"])
    return "".join(rng.choice("abcdefghij") for _ in range(rng.randint(1, 10)))


def one(k):
    small = kind in ("tiny", "i", "w", "t")
    if k == "i":
        return str(rng.randint(-3, 3) if small else rng.randint(-10**9, 10**9))
    if k == "w":
        return word()
    return f"{rng.randint(0, 2 if small else 23)} {rng.randint(0, 2 if small else 59)}"


print(q)
for _ in range(q):
    k = kind if kind in ("i", "w", "t") else rng.choice("iwt")
    v = [one(k) for _ in range(3)]
    if kind == "ties":
        v[rng.randint(0, 2)] = v[rng.randint(0, 2)]
    print(k, *v)
