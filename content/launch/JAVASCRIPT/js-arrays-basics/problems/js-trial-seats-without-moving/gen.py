import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
pool = ["asha", "bilal", "chitra", "dev", "esha", "farid", "gita", "hari", "isha", "jai"]
print(n, q)
if kind == "equal":
    print(*["asha"] * n)
else:
    print(*[rng.choice(pool) for _ in range(n)])
for _ in range(q):
    op = {"tries": "try", "keeps": "keep"}.get(kind) or rng.choice(["try", "keep"])
    a = rng.randint(1, n)
    b = a if kind == "same" else rng.randint(1, n)
    print(op, a, b)
