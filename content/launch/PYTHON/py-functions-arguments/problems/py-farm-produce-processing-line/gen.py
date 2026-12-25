import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["wash", "sort", "dry", "bag"]
def reg():
    f = 1 if kind == "onefarm" else rng.randint(1, 2)
    n = rng.choice(names[:2] if kind == "rereg" else names)
    op = rng.choice(["add", "times", "less", "pack"])
    if op == "add":
        a = [rng.randint(0, 1000 if kind == "big" else 20) for _ in range(rng.randint(0, 5))]
    elif op == "times":
        a = [rng.randint(2, 9) if kind == "big" else rng.randint(0, 3)]
    elif op == "less":
        a = []
        if rng.random() < 0.5:
            a.append("percent=%d" % rng.choice([0, 10, 50, 100]))
        if rng.random() < 0.4:
            a.append("keep=%d" % rng.randint(0, 30))
    else:
        a = ["size=%d" % rng.randint(1, 20)] if rng.random() < 0.6 else []
    print("reg", f, n, op, *a)
print(q)
start = min(q, 6)
for i in range(q):
    r = rng.random()
    if i < start // 2 or r < (0.35 if kind == "rereg" else 0.2):
        reg()
    elif i < start or r < 0.55:
        f = 1 if kind == "onefarm" else rng.randint(1, 2)
        if kind == "zero":
            lim = rng.choice([0, 0, 5, "-"])
        elif kind == "limit":
            lim = rng.randint(0, 40)
        else:
            lim = rng.choice(["-", "-", "-", rng.randint(0, 1000000 if kind == "big" else 100)])
        size = 10 if kind == "big" else rng.randint(0, 4)
        pool = names[:2] if kind == "rereg" else names
        print("build", f, rng.randint(1, 3), lim, *[rng.choice(pool) for _ in range(size)])
    else:
        print("run", rng.randint(1, 3), rng.randint(0, 1000000 if kind == "big" else 60))
