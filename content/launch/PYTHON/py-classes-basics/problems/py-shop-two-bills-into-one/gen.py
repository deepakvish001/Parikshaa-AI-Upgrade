import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
names = ["laddu", "barfi", "jalebi", "peda", "halwa", "kaju", "rasgulla", "soan", "gujiya", "mysore"]
if kind == "few":
    names = names[:2]
elif kind == "many":
    names = names + [n[:6] + "s" for n in names] + [n[:6] + "x" for n in names]
print(k, q)
weights = {"adds": [2, 6, 2, 2, 1], "same": [4, 2, 1, 6, 1]}.get(kind, [5, 3, 2, 2, 1])
adds = 0
for _ in range(q):
    op = rng.choices(["put", "add", "show", "same", "plus"], weights)[0]
    if op == "add":
        adds += 1
        if adds > 60:
            op = "put"
    i, j, t = (rng.randint(1, k) for _ in range(3))
    if op == "put":
        print(op, i, rng.choice(names), rng.choice([1, 1, 2, rng.randint(1, 100)]))
    elif op == "add":
        print(op, i, j, t)
    elif op == "show":
        print(op, i)
    elif op == "same":
        print(op, i, j)
    else:
        print(op, i, rng.randint(-100, 100))
