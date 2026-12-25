import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
limit = {"one": 1, "wide": 1000}.get(kind, rng.randint(1, 3))
print(m, limit, q)
names = ["ISSUE", "RETURN", "RENEW", "LOST"]
for i in range(q):
    name = rng.choice(names)
    if kind == "full":
        name = rng.choice(["ISSUE", "ISSUE", "ISSUE", "RENEW"])
    elif kind == "empty":
        name = rng.choice(["RETURN", "RENEW", "LOST"])
    elif kind == "lost":
        name = rng.choice(["ISSUE", "LOST"])
    elif kind == "wide":
        name = "LOST" if i % 2 else "ISSUE"
    print(name, rng.randint(1, m))
