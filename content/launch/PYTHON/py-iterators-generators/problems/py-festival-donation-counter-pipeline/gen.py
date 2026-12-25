import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b, q, kind = A[1], A[2], A[3], A[4]
if kind == "plain":
    a = b = 0
def stage():
    name = "pack" if kind == "packs" else rng.choice(["cut", "min", "pack"])
    v = rng.randint(1, 4) if name == "pack" else rng.randint(1, 8)
    if kind == "bigpack":
        name, v = "pack", rng.choice([1, 100000])
    return f"{name} {v}"
print(a, b, q)
for _ in range(a + b):
    print(stage())
for i in range(q):
    c = 1 if kind == "plain" or rng.randint(1, 2) == 1 else 2
    if kind not in ("plain", "bigpack") and rng.randint(1, 7) == 1:
        print(c, "end")
    elif kind == "plain" and i == q - 1:
        print(c, "end")
    else:
        print(c, rng.randint(1, 1000 if kind == "plain" else 20))
