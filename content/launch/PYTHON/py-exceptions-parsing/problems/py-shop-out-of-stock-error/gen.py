import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
items = ["it%d" % i for i in range(n)]
big = 1000000 if kind == "big" else 10
print(n, q)
for x in items:
    print(x, 0 if kind == "empty" else rng.randint(0, big))
names = (items[:2] if kind == "few" else items) + ["none"]
have = {}
for _ in range(q):
    v = rng.randint(1, big if kind != "small" else 3)
    print(rng.choice(names), 1 if kind == "ones" else v)
