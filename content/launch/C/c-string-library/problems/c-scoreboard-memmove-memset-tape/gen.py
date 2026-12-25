import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
print(*[rng.randint(-9, 9) if kind != "wide" else rng.randint(-1000, 1000) for _ in range(n)])
for i in range(q):
    op = rng.choice("IDCCP")
    if kind == "insert":
        print("I", 0 if i % 3 else rng.randint(0, min(5, n - 1)), rng.choice([n, n - 1, n // 2, 1000000000]), rng.randint(-1000, 1000))
        continue
    if kind == "delete" and op != "C":
        op = "D"
    if kind == "copy":
        op = "C"
    if op == "P":
        print("P", rng.randint(0, n - 1))
    elif op == "C":
        ln = rng.randint(0, n)
        if kind == "copy":
            ln = max(0, n - rng.randint(1, 3))
        print("C", rng.randint(0, n - ln), rng.randint(0, n - ln), ln)
    else:
        p = rng.randint(0, n - 1)
        k = rng.choice([0, 1, rng.randint(0, n), n - p, n - p + 1, 1000000000])
        print(op, p, k, rng.choice([0, -1, 1, 7, rng.randint(-1000, 1000)]))
