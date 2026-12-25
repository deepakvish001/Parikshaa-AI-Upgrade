import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q, 0 if kind in ("next", "low") else rng.randint(0, 1000))
print(*[rng.randint(1, 1000) for _ in range(n)])
cmds = []
for _ in range(q):
    r = rng.randint(1, 100)
    if kind == "next":
        cmds.append("next")
    elif kind == "low":
        cmds.append("next" if r <= 99 else "limit %d" % rng.randint(0, 5))
    elif kind == "grow":
        cmds.append("next" if r <= 55 else "add %d" % rng.randint(1, 1000))
    elif kind == "limit":
        cmds.append("next" if r <= 60 else "limit %d" % rng.choice([0, 500, 900, 999, 1000]))
    else:
        cmds.append("next" if r <= 60 else "add %d" % rng.randint(1, 1000) if r <= 80 else "limit %d" % rng.randint(0, 1000))
if "next" not in cmds:
    cmds[-1] = "next"
print("\n".join(cmds))
