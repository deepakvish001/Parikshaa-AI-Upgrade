import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

limit, q, kind = A[1], A[2], A[3]
print(limit, q)
if kind == "many":
    for i in range(q):
        print("put", i + 1, 1)
elif kind == "stars":
    half = q // 3
    for i in range(q):
        if i < half:
            print("put", i + 1, 1)
        elif i < 2 * half:
            print("star", i - half + 1)
        else:
            print("put", i + 1, 1)
else:
    codes = 1000000 if q > 1000 and kind == "wide" else max(3, min(q // 2, limit + 3))
    if kind == "big":
        codes = 20000
    weights = {"starry": "pssr", "reads": "prrs"}.get(kind, "pppprrs")
    for _ in range(q):
        c = rng.choice(weights)
        code = rng.randint(1, codes)
        if c == "p":
            top = limit + 2 if kind == "over" else max(1, limit // 3)
            if kind == "ones":
                top = 1
            if kind == "big":
                top = 100
            if kind == "wide":
                top = limit
            print("put", code, rng.randint(1, min(top, 1000000)))
        else:
            print("read" if c == "r" else "star", code)
