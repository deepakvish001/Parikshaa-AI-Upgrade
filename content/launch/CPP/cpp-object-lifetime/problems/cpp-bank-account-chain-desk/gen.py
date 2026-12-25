import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 1000000000 if kind == "big" else 10
print(n, q)
if kind == "equal":
    print(*[5] * n)
else:
    print(*[rng.randint(0, top) if kind != "big" else rng.randint(top - 5, top) for _ in range(n)])
left = 10000
for i in range(q):
    k = min(rng.randint(1, max(1, 2 * min(10000, 5 * q) // q - 1)), left - (q - i - 1))
    left -= k
    ops = []
    for _ in range(k):
        op = rng.choice("dwtr")
        if kind == "move":
            op = rng.choice("tr")
        x = rng.randint(1, top)
        if kind == "equal":
            x = rng.choice([3, 5])
        j = rng.randint(1, n if kind != "self" else 1)
        if op == "r":
            ops.append("r %d" % j)
        elif op == "t":
            ops.append("t %d %d" % (j, x))
        else:
            ops.append("%s %d" % (op, x))
    print(1 if kind == "self" else rng.randint(1, n), k, " ".join(ops))
