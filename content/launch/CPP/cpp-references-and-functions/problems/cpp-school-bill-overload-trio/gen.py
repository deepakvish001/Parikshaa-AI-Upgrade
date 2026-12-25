import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    k = rng.choice("NPMK") if kind in ("mix", "big", "small") else kind
    top = 5 if kind == "small" else 100
    if k == "N":
        print("N", 100 if kind == "big" else rng.randint(1, top))
    elif k == "P":
        print("P", 100 if kind == "big" else rng.randint(1, top), 100 if kind == "big" else rng.randint(1, top))
    elif k == "M":
        v = 400 if kind == "big" else rng.randint(1, top * 4)
        print("M", f"{v / 4:.2f}")
    else:
        print("K", rng.choice("ABC"))
