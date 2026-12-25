import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
titles = ["gita", "atlas", "maths"]
print(n, q)
if kind in ("biglabel", "bigcopy"):
    print(" ".join(rng.choice(titles) for _ in range(n)))
    half = q // 3
    if kind == "biglabel":
        for i in range(half):
            print("T", i % n + 1, 1)
        print("T", 1, 2)
        for _ in range(q - half - 1):
            print("C 1 2")
    else:
        for i in range(half):
            print("T 1", i + 1)
        print("T 2 1")
        for _ in range(q - half - 1):
            print("S 1 2")
else:
    print(" ".join("gita" if kind == "same" else rng.choice(titles) for _ in range(n)))
    top = {"dense": 3, "wide": 100000, "large": 40}.get(kind, 4)
    if q > 1000 and n >= 1000:
        top = max(top, 40)
    mix = {"draw": "TTTWCS", "off": "TTUUCS", "ask": "TTCCSS"}.get(kind, "TTTTUWCCS")
    for _ in range(q):
        c = rng.choice(mix)
        if c in "TU":
            print(c, rng.randint(1, n), rng.randint(1, top))
        elif c == "W":
            print(c, rng.randint(1, n))
        elif c == "C":
            print(c, rng.randint(1, top), rng.randint(1, top))
        else:
            print(c, rng.randint(1, n), rng.randint(1, n))
