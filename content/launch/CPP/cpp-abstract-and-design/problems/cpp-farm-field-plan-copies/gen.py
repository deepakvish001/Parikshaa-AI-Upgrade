import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = 1000 if kind == "big" else 5
print(q)
groups = []
n = 0
for t in range(q):
    def side():
        return top if kind == "big" else rng.randint(1, top)
    if n == 0 or (not groups and t > 0):
        if rng.random() < 0.5 and n > 0 or t > 1:
            print("group")
            n += 1
            groups.append(n)
            continue
        print(rng.choice(["rect", "tri"]), side(), side())
        n += 1
        continue
    op = rng.choices(["rect", "tri", "group", "copy", "add", "widen", "show"], [2, 2, 2 if kind != "nest" else 5, 2, 7 if groups else 0, 3, 5])[0]
    if op in ("rect", "tri"):
        print(op, side(), side())
        n += 1
    elif op == "group":
        print("group")
        n += 1
        groups.append(n)
    elif op == "copy":
        i = rng.choice(groups) if groups and rng.random() < 0.7 else rng.randint(1, n)
        print("copy", i)
        n += 1
        if i in groups:
            groups.append(n)
    elif op == "add":
        g = rng.choice(groups)
        i = g if kind == "self" and rng.random() < 0.5 else rng.choice(groups) if rng.random() < 0.4 else rng.randint(1, n)
        print("add", g, i)
    else:
        i = rng.choice(groups) if groups and rng.random() < 0.6 else rng.randint(1, n)
        if op == "widen":
            print("widen", i, top if kind == "big" else rng.randint(1, top))
        else:
            print("show", i)
