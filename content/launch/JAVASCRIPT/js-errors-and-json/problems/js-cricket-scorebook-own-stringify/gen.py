import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, q, top = A[1], A[2], A[4]
words = ["a", "six", "o\"k", "b\\c", "", "over", "at:"]
def scalar():
    if kind == "odd":
        return rng.choice(["u", "x", "nan", "inf", "neg0", "u", "x", "z"])
    return rng.choice(["n%d" % rng.randint(-99, 999), "n2.5", "n-0.75", "s" + rng.choice(words), "t", "f", "z", "u", "x", "nan", "inf", "neg0"])
def build():
    types = []
    for i in range(n):
        if kind == "json":
            types.append(rng.choice("oajjjw"))
        elif kind == "deep":
            types.append(rng.choice("oa"))
        else:
            types.append(rng.choice("ooaaajw" if i else "oa"))
    rows = []
    for i, t in enumerate(types):
        def ref():
            if kind in ("cycle", "json") and rng.random() < 0.25:
                return "@%d" % rng.randrange(n)
            if i + 1 < n:
                return "@%d" % (i + 1 if kind == "deep" else rng.randrange(i + 1, n))
            return scalar()
        def value():
            return ref() if rng.random() < (0.6 if kind in ("shared", "json", "cycle") else 0.35) else scalar()
        if t == "w":
            rows.append([t])
        elif t == "j":
            rows.append([t, ref() if rng.random() < 0.7 else scalar()])
        else:
            vals = [value() for _ in range(rng.randint(0, top))]
            if kind == "deep" and i + 1 < n:
                vals = vals[:2] + ["@%d" % (i + 1)]
                vals = [v if j == len(vals) - 1 or v[0] != "@" else "n1" for j, v in enumerate(vals)]
            rows.append([t, vals])
    return rows
def cost(rows, roots):
    total = [0]
    opened = set()
    def walk(tok):
        total[0] += 8
        if total[0] > 120000 or tok[0] != "@":
            return
        i = int(tok[1:])
        r = rows[i]
        if r[0] == "w":
            return
        if r[0] == "j":
            tok = r[1]
            if tok[0] != "@":
                return
            i = int(tok[1:])
            r = rows[i]
        if i in opened or r[0] not in "oa":
            return
        opened.add(i)
        for v in r[1]:
            walk(v)
        opened.discard(i)
    for tok in roots:
        opened.clear()
        walk(tok)
    return total[0]
tries = 0
while True:
    rows = build()
    roots = ["@0"] + ["@%d" % rng.randrange(n) if rng.random() < 0.85 else scalar() for _ in range(q - 1)]
    if cost(rows, roots) <= 120000:
        break
    tries += 1
    if tries % 10 == 0:
        if q > 20:
            q = q * 3 // 4
        else:
            top = max(1, top - 1)
print(n, q)
for r in rows:
    if r[0] == "w":
        print("w")
    elif r[0] == "j":
        print("j", r[1])
    elif r[0] == "a":
        print("a", len(r[1]), *r[1])
    else:
        print("o", len(r[1]), *["k%s %s" % ("abcdefghijkl"[j], v) for j, v in enumerate(r[1])])
print(*roots)
