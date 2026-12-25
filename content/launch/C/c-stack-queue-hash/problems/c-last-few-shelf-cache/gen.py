import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, q, span, kind = A[1], A[2], A[3], A[4]
print(cap, q)
if kind == "fill":
    keys = rng.sample(range(1, 1000000001), cap)
    for i in range(q):
        if i < cap:
            print(1, keys[i])
        else:
            print(1, keys[rng.randrange(0, max(1, cap // 2))] if rng.randint(1, 100) <= 70 else 1000000000 - i)
else:
    pool = rng.sample(range(1, max(span, 2) + 1), min(span, 40000)) if span <= 100000 else rng.sample(range(1, span + 1), 40000)
    w = {"mix": (60, 20), "back": (50, 40), "drop": (50, 10), "ask": (100, 0), "big": (70, 15)}[kind]
    for i in range(q):
        r = rng.randint(1, 100)
        k = 1 if r <= w[0] else 2 if r <= w[0] + w[1] else 3
        print(k, rng.choice(pool) if kind != "big" else 1000000000 - rng.randrange(span))
