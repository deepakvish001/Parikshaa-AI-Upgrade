import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "kabir", "tara"]
print(q)
for i in range(q):
    if kind == "quiet":
        c = rng.choice(["periods", "periods", "notice"]) if i else "periods"
    elif kind == "asks":
        c = rng.choice(["periods", "notice", "notice", "open", "teach"])
    elif kind == "late":
        c = "periods" if i < q // 2 else rng.choice(["open", "teach", "notice"])
    elif kind == "teach":
        c = rng.choice(["teach", "teach", "notice"])
    else:
        c = rng.choice(["open", "teach", "notice", "periods"])
    print("teach " + rng.choice(names) if c == "teach" else c)
