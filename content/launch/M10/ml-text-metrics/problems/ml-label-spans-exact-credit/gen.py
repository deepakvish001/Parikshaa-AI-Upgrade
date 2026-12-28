import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, m, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = ["HOUSE", "STREET", "CITY", "PIN", "STATE", "NAME", "FLOOR", "AREA", "PO", "SHOP"]
big = kind in ("full", "long")


def proper(size, types, gap):
    tags = []
    while len(tags) < size:
        if rng.random() < gap:
            tags.append("O")
        else:
            x = rng.choice(types)
            tags += ["B-" + x] + ["I-" + x] * rng.choice([0, 0, 1, 1, 2, 3])
    return tags[:size]


def blur(tags, types):
    out = list(tags)
    for i in range(len(out)):
        z = rng.random()
        if z < 0.06:
            out[i] = "O"
        elif z < 0.12:
            out[i] = rng.choice("BI") + "-" + rng.choice(types)
        elif z < 0.2 and out[i] != "O":
            out[i] = ("I" if out[i][0] == "B" else "B") + out[i][1:]
    return out


out = [str(t)]
for _ in range(t):
    lines = s if big else rng.randint(1, s)
    n = k if big else rng.randint(1, k)
    types = rng.sample(names, n)
    out += ["%d %d" % (lines, n), " ".join(types)]
    use = rng.sample(types, rng.randint(1, n)) if kind in ("few", "quiet") else types
    for _ in range(lines):
        size = m if big else rng.randint(1, m)
        if kind == "wild":
            x = [rng.choice(["O"] + [a + "-" + b for a in "BI" for b in use]) for _ in range(size)]
            y = [w if rng.random() < 0.6 else rng.choice(["O"] + [a + "-" + b for a in "BI" for b in use]) for w in x]
        elif kind == "quiet":
            x = proper(size, use, 0.95)
            y = proper(size, use, 0.95)
        else:
            x = proper(size, use, 0.1 if kind == "touch" else 0.35)
            y = blur(x, use)
        out += [" ".join(x), " ".join(y)]
print("\n".join(out))
