import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mk, kind = A[1], A[2], A[3]
ev = ["glitch", "wire", "battery", "alarm"]
print(q)
for i in range(q):
    w = "glitch" if kind in ("parent", "other") else "wire" if kind == "child" else rng.choice(ev)
    k = 0 if kind == "empty" else mk if kind in ("late", "clean") else rng.randint(0, mk)
    if kind == "clean":
        e = ["ok"] * k
    elif kind == "late":
        e = ["ok"] * k
        if k:
            e[-1] = rng.choice(ev)
    elif kind == "parent":
        e = [rng.choice(["ok", "wire", "battery", "glitch"]) for _ in range(k)]
    elif kind == "child":
        e = [rng.choice(["ok", "glitch", "wire", "battery"]) for _ in range(k)]
    elif kind == "other":
        e = [rng.choice(["ok", "alarm"]) for _ in range(k)]
    else:
        e = [rng.choice(["ok", "ok", "ok"] + ev) for _ in range(k)]
    print(w, k, *e)
