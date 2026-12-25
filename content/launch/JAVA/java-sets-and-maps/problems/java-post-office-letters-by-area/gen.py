import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
areas = ["agra", "bhuj", "kota"] if kind != "many" else ["a" + "".join(chr(97 + (i // 26 ** j) % 26) for j in range(3)) for i in range(400)]
if kind == "one":
    areas = ["agra"]
print(q)
size = {}
total = 0
for _ in range(q):
    r = rng.randint(1, 100)
    c = 1 if kind == "single" else rng.randint(1, 2)
    a = rng.choice(areas)
    top = {"nothing": 0, "takes": 40}.get(kind, 55)
    if r <= top:
        size[c, a] = size.get((c, a), 0) + 1
        print("put", c, a, rng.randint(1, 1000000))
    elif r <= 85 and total + size.get((c, a), 0) <= 90000:
        op = "take" if kind == "takes" or rng.random() < 0.4 else "show"
        total += size.get((c, a), 0)
        if op == "take":
            size[c, a] = 0
        print(op, c, a)
    else:
        print("areas", c)
