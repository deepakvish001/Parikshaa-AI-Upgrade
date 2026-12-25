import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

limit, q, kind = A[1], A[2], A[3]
adds = {"flood": 0.7, "drain": 0.3, "fails": 0.35, "boom": 0.5, "one": 0.4}.get(kind, 0.45)
print(limit, q)
for i in range(q):
    if rng.random() < adds or (kind == "drain" and i < q // 3):
        tries = 3 if kind in ("fails", "boom") else 1 if kind == "one" else rng.randint(1, 3)
        boom = rng.randint(0, 3) if kind == "boom" else (rng.randint(1, 3) if rng.random() < 0.1 else 0)
        if kind == "clean":
            boom = 0
        print("add s%d %d %d" % (i, tries, boom))
    else:
        bad = {"fails": 0.8, "clean": 0.0}.get(kind, 0.35)
        print("fail" if rng.random() < bad else "ok", rng.randint(0, 20) if kind != "oldest" else 0)
