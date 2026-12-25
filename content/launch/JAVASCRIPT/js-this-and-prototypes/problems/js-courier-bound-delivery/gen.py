import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
r = random.Random(A[0])
q = A[1]
kind = A[2]
a = r.randint(1, 4) if q < 100 else 10
words = ["box", "pen", "ink", "cup", "bag", "map"]
def items():
    k = r.randint(0, 4 if kind == "long" else 2)
    s = [r.choice(words) for _ in range(k)]
    if k and r.random() < (0.5 if kind == "depot" else 0.04):
        s[0] = "depot"
    return " ".join([str(k)] + s)
nf, nc, binds = 1, a, 0
rows = []
made = []
for i in range(q - 1):
    t = r.random()
    if binds < 20 and (t < 0.2 or (kind == "chain" and i < 20 and t < 0.8)):
        f = nf - 1 if kind == "chain" and r.random() < 0.7 else r.randrange(nf)
        rows.append("bind %d %d %s" % (f, r.randrange(nc), items()))
        nf += 1
        binds += 1
        continue
    f = r.randrange(nf)
    how = r.choice(["plain", "method", "call", "new"])
    c = r.choice(made) if made and (kind == "made" or r.random() < 0.3) and r.random() < 0.8 else r.randrange(nc)
    if how == "new" or (kind == "made" and t < 0.45):
        it = items()
        rows.append("new %d %s" % (f, it))
        if it.split()[1:2] != ["depot"]:
            pass
        how = "new"
        made_it = True
        # depot detection needs the bound presets, so only track plain Delivery
        if f == 0 and it.split()[1:2] != ["depot"]:
            made.append(nc)
            nc += 1
    elif how == "plain":
        rows.append("plain %d %s" % (f, items()))
    else:
        rows.append("%s %d %d %s" % (how, c, f, items()))
rows.append("plain %d %s" % (nf - 1, items()))
print(a, len(rows))
print(" ".join("".join(r.choice("kmnprt") for _ in range(2)) + "a" for _ in range(a)))
print("\n".join(rows))
