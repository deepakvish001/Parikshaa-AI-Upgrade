import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, kind = A[1], A[2], A[3], A[4]
small = r * c < 50
top = 3 if small else 1000
print(r, c, q)
for _ in range(r):
    print(*[rng.randint(0, top) for _ in range(c)])
walkers, height, heavy = 0, r, 0
cmds = []
for i in range(q):
    x = rng.randint(1, 100)
    if walkers == 0 or (x <= 6 and walkers < (4 if small else 50) and kind != "walk"):
        cmds.append("new")
        walkers += 1
        continue
    w = rng.randint(1, walkers)
    if kind == "walk":
        cmds.append(("next %d" if x <= 80 else "peek %d") % w)
    elif x <= 45:
        cmds.append("next %d" % w)
    elif x <= 65:
        cmds.append("peek %d" % w)
    elif x <= 75:
        cmds.append("set %d %d %d" % (rng.randint(1, height), rng.randint(1, c), rng.randint(0, top)))
    elif x <= (90 if kind == "add" else 80) and (height + 1) * c <= 60000 and c <= 500:
        cmds.append("row " + " ".join(str(rng.randint(0, top)) for _ in range(c)))
        height += 1
    elif x >= (85 if kind == "end" else 96) and heavy < 10:
        cmds.append(rng.choice(["rest %d" % w, "twin" if x > 97 else "rest %d" % w]))
        heavy += 1
    else:
        cmds.append("next %d" % w)
cmds[-1] = "peek 1"
print("\n".join(cmds))
