import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
ks = {"small": 3, "one": 1, "big": 100000}.get(kind, 4)
w = {"spendy": [3, 5, 1, 2], "ask": [2, 2, 5, 2], "pass": [3, 1, 1, 6]}.get(kind, [3, 3, 2, 3])
print(q)
for _ in range(q):
    op = rng.choices(["give", "spend", "held", "pass"], weights=w)[0]
    a = "c%d" % rng.randrange(m)
    k = rng.randint(1, ks) if kind != "big" else 100000
    if op == "held":
        print(op, a)
    elif op == "pass":
        print(op, a, "c%d" % rng.randrange(m), k)
    else:
        print(op, a, k)
