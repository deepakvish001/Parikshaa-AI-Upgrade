import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
r = random.Random(A[0])
q = A[1]
kind = A[2]
out = ["family S0 -", "player x0 S0"]
fams = ["S0"]
things = ["x0"]
movable = ["x0"]
lits = ["number", "string", "boolean", "null", "undefined", "object", "bare", "array", "function"]
builtin = ["Object", "Array", "Function", "String", "Number"]
def target():
    return r.choice(builtin) if r.random() < (0.6 if kind == "lit" else 0.15) else r.choice(fams[-6:] if r.random() < 0.5 else fams)
if kind == "deep":
    for i in range(1, q // 2):
        out.append("family S%d S%d" % (i, i - 1))
        fams.append("S%d" % i)
while len(out) < q - 1:
    t = r.random()
    if kind == "lit" and t < 0.6:
        out.append("lit %s %s" % (r.choice(lits), target()))
    elif kind == "deep":
        if t < 0.2:
            x = "x%d" % len(things)
            out.append("player %s %s" % (x, fams[-1]))
            things.append(x)
            movable.append(x)
        else:
            out.append("ask %s %s" % (r.choice(things), r.choice(fams[:3] + fams[-3:])))
    elif t < 0.12:
        f = "S%d" % len(fams)
        out.append("family %s %s" % (f, r.choice(fams[-3:])))
        fams.append(f)
    elif t < 0.4:
        x = "x%d" % len(things)
        how = r.choice(["player", "player", "clone", "proto"])
        if how == "player":
            out.append("player %s %s" % (x, r.choice(fams)))
            movable.append(x)
        elif how == "clone":
            out.append("clone %s %s" % (x, r.choice(things[-5:])))
            movable.append(x)
        else:
            out.append("proto %s %s" % (x, r.choice(fams)))
        things.append(x)
    elif t < (0.6 if kind == "change" else 0.46):
        if r.random() < 0.5:
            out.append("swap %s" % r.choice(fams))
        else:
            out.append("move %s %s" % (r.choice(movable), r.choice(fams)))
    elif t < 0.9:
        out.append("ask %s %s" % (r.choice(things[-8:]), target()))
    else:
        out.append("lit %s %s" % (r.choice(lits), target()))
out.append("ask %s %s" % (things[-1], target()))
print(len(out))
print("\n".join(out))
