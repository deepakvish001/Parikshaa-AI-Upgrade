import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind == "big"


def spec():
    w = rng.choice(["plain", "free", "off"])
    if kind in ("free", "off"):
        w = kind
    if w == "plain":
        return "plain"
    if w == "free":
        return "free %d" % (rng.randint(1, 1000) if big else rng.randint(1, 5))
    step = rng.randint(1, 1000000) if big else rng.randint(1, 60)
    return "off %d %d" % (step, rng.randint(1, step))


print(n, q)
for _ in range(n):
    print(spec())
words = ["sell"] * 5 + ["quote"] * 2 + ["rule", "also", "coupon", "total"]
if kind == "change":
    words += ["rule"] * 4
if kind == "stack":
    words += ["also"] * 3 + ["coupon"] * 2
depth = [0] * n
for _ in range(q):
    w = rng.choice(words)
    i = rng.randint(1, n)
    if w in ("also", "coupon"):
        if depth[i - 1] >= 30:
            w = "sell"
        else:
            depth[i - 1] += 1
    if w in ("sell", "quote"):
        if big:
            print(w, i, rng.randint(900, 1000), rng.randint(900, 1000))
        else:
            print(w, i, rng.randint(1, 20), rng.randint(1, 12))
    elif w == "rule":
        depth[i - 1] = 0
        print(w, i, spec())
    elif w == "also":
        print(w, i, spec())
    elif w == "coupon":
        print(w, i, rng.randint(1, 1000000 if big and rng.random() < 0.3 else 40))
    else:
        print(w, i)
