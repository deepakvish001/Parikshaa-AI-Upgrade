import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "chain":
    print(1, q)
    print(1)
    for i in range(1, q + 1):
        print(i, "A", i + 1)
elif kind == "churn":
    print(n, q)
    print(*range(1, n + 1))
    for i in range(q):
        print(i % n + 1, "B", i % n + 1)
elif kind == "clear":
    print(n, q)
    print(*range(1, n + 1))
    for i in range(q):
        print(1, "D", (i % n) + 1 if i % n else n)
else:
    top = max(1, n + n // 2 + 2)
    print(max(1, n), q)
    n = max(1, n)
    print(*rng.sample(range(1, top + 1), n))
    ops = {"add": "AAAB", "del": "DDDA", "back": "BBBA"}.get(kind, "ADB")
    for _ in range(q):
        print(rng.randint(1, top), rng.choice(ops), rng.randint(1, top))
