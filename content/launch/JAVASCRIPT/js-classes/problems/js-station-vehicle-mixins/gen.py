import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
n = 0
for i in range(q):
    if i == 0 or rng.random() < (0.5 if kind == "many" else 0.12) or (kind == "two" and n < 2):
        if kind == "plain" and rng.random() < 0.6:
            s = "-"
        elif kind in ("two", "same"):
            s = "TDF" if kind == "same" else "DFT"
        else:
            p = ["F", "T", "D"]
            rng.shuffle(p)
            s = "".join(p[: rng.randint(0, 3)]) or "-"
        n += 1
        print("new", "".join(rng.choice("abc") for _ in range(rng.randint(1, 6))), s)
        continue
    op = rng.choice(["fuel", "sell", "late", "has", "show", "reset", "show", "sell", "fuel"])
    j = rng.randint(1, n)
    if op in ("fuel", "sell", "late"):
        print(op, j, rng.randint(1, 100) if kind == "big" else rng.randint(1, 25))
    else:
        print(op, j)
