import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
r = random.Random(A[0])
q = A[1]
kind = A[2]
limit = 3 if q < 15 else (6 if q < 50 else 50)
rows = []
types = ["Kite"]
kites = []
def rule():
    return "%s %d" % (r.choice(["add", "add", "mul", "pre", "set"] if kind != "deep" else ["add", "mul", "pre"]), r.choice([0, 1, 2, 3, 1000, r.randint(0, 1000)]))
def word():
    return "".join(r.choice("abcxy") for _ in range(r.randint(1, 5)))
def new_type():
    t = "T%d" % len(types)
    p = types[-1] if kind == "deep" or r.random() < 0.6 else r.choice(types)
    rows.append("type %s %s %s" % (t, p, rule() if r.random() < 0.8 else "none 0"))
    types.append(t)
def new_kite():
    x = "k%d" % len(kites)
    t = types[-1] if r.random() < 0.6 else r.choice(types)
    rows.append("make %s %s %d %s" % (x, t, r.randint(1, 1000), word()))
    kites.append(x)
new_type()
if kind == "deep":
    while len(types) <= min(limit, q // 3):
        new_type()
        if r.random() < 0.3:
            rows.append("sign %s %s" % (types[-1], word()))
new_kite()
while len(rows) < q - 1:
    t = r.random()
    if t < 0.12 and len(types) <= limit:
        new_type()
    elif t < 0.22:
        new_kite()
    elif t < (0.45 if kind == "change" else 0.34):
        c = r.choice(["rule", "sign", "drop", "drop"])
        x = r.choice(types[1:])
        if c == "rule":
            rows.append("rule %s %s" % (x, rule()))
        elif c == "sign":
            rows.append("sign %s %s" % (x, word()))
        else:
            rows.append("drop %s %s" % (x, r.choice(["fly", "title"])))
    elif t < 0.5:
        rows.append("grow %s %d" % (r.choice(kites), r.randint(0, 1000)))
    elif t < 0.8:
        rows.append("fly %s %d" % (r.choice(kites), r.randint(0, 1000)))
    else:
        rows.append("title %s" % r.choice(kites))
rows.append("fly %s %d" % (kites[-1], r.randint(0, 1000)))
print(len(rows))
print("\n".join(rows))
