import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = {"tiny": rng.randint(0, 6), "bundles": rng.randint(1, 5), "torn": rng.randint(1, 5), "inner": rng.randint(1, 6), "big": 20000, "wide": 3, "loose": 20000}[kind]
def code():
    first = rng.choice({"torn": "XXXA", "inner": "AXR"}.get(kind, "ABRX"))
    return first + "".join(rng.choice("AXR12") for _ in range(rng.randint(0, 7 if kind in ("big", "wide", "loose") else 2)))
print(n)
for i in range(n):
    b = kind == "bundles" or (kind != "loose" and rng.random() < 0.35)
    if kind == "wide":
        b = True
    if b:
        k = 16000 if kind == "wide" else rng.randint(0, 3)
        if kind == "big":
            k = rng.randint(0, 2)
        print("B", k, *[code() for _ in range(k)])
    else:
        print("S", code())
