import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
big = kind == "big"
for _ in range(n):
    size = 10000 if big else rng.randint(1, 6 if kind == "card" else 30)
    drain = 10 if kind == "drain" else 1 if big else rng.randint(1, 10 if kind == "mix" else 5)
    print(size, drain)
words = ["shoot"] * 5 + ["charge", "format", "swap", "status"]
if kind == "swap":
    words += ["swap"] * 4 + ["status"] * 2
if kind == "charge":
    words += ["charge"] * 4
for _ in range(q):
    w = rng.choice(words)
    i = rng.randint(1, n)
    if w == "shoot":
        hi = {"big": 60, "card": 8, "drain": 12}.get(kind, 40)
        print(w, i, rng.randint(1, hi))
    elif w == "charge":
        print(w, i, rng.choice([1, 100]) if big else rng.randint(1, 100 if kind == "charge" else 30))
    elif w == "swap":
        print(w, i, rng.randint(1, n))
    else:
        print(w, i)
