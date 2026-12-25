import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
r = w = wr = ww = 0
ev = []
pw = {"mix": 30, "readers": 8, "writers": 75, "queue": 35, "churn": 40}[kind]
for i in range(q):
    leaves = []
    if r:
        leaves.append("R-")
    if w:
        leaves.append("W-")
    pl = {"mix": 40, "readers": 30, "writers": 40, "queue": 15 if i < q // 2 else 75, "churn": 50}[kind]
    if leaves and rng.randint(1, 100) <= pl:
        e = rng.choice(leaves)
    else:
        e = "W+" if rng.randint(1, 100) <= pw else "R+"
    if e == "R+":
        if w == 0:
            r += 1
        else:
            wr += 1
    elif e == "W+":
        if r == 0 and w == 0 and wr == 0:
            w = 1
        else:
            ww += 1
    else:
        if e == "R-":
            r -= 1
        else:
            w = 0
        if w == 0 and wr:
            r, wr = r + wr, 0
        if r == 0 and w == 0 and wr == 0 and ww:
            ww, w = ww - 1, 1
    ev.append(e)
print(q)
print("\n".join(ev))
