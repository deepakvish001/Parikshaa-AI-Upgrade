import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

wait, q, kind = A[1], A[2], A[3]
print(wait, q)
t = rng.randint(0, 5)
names = ["asha", "ravi", "meena", "john", "farid"]
for i in range(q):
    if i:
        if kind == "burst":
            step = rng.choice([0, 0, 1, 2])
        elif kind == "edge":
            step = rng.choice([0, wait, wait, wait - 1, wait + 1, 2 * wait])
        elif kind == "sparse":
            step = rng.randint(0, 3 * wait)
        else:
            step = rng.randint(0, max(1, wait // 2))
        t = min(t + max(0, step), 1000000)
    p = rng.random()
    cut = {"flush": 0.3, "cancel": 0.3, "burst": 0.08}.get(kind, 0.12)
    if i == 0 or p > cut:
        print(t, "call", rng.choice(names), rng.randint(0, 1000))
    elif kind == "flush":
        print(t, "flush")
    elif kind == "cancel":
        print(t, "cancel")
    else:
        print(t, rng.choice(["flush", "cancel"]))
