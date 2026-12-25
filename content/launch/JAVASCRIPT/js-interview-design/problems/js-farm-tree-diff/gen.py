import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, depth, kind = A[1], A[2], A[3]
tags = ["field", "shed"]
count = [1]
def node(tag, key, value):
    return [tag, key, value, []]
def grow(total):
    root = node("farm", "-", "a")
    flat = [(root, 0)]
    for i in range(1, total):
        room = [x for x in flat if x[1] < depth]
        p, d = rng.choice(room[-30:] if kind == "deep" else room)
        keyed = {"keys": 1.0, "nokeys": 0.0}.get(kind, 0.6)
        key = "k%d" % i if rng.random() < keyed else "-"
        c = node(rng.choice(tags), key, rng.choice("abc"))
        p[3].append(c)
        flat.append((c, d + 1))
    return root
def size(t):
    return 1 + sum(size(c) for c in t[3])
def change(t, d):
    tag, key, value, kids = t
    rate = 0.02 if kind == "few" else 0.15
    if kind != "same":
        if d and rng.random() < (0.3 if kind == "tags" else rate / 3):
            tag = rng.choice(tags)
        if rng.random() < rate:
            value = rng.choice("abc")
    out = [change(c, d + 1) for c in kids]
    if kind != "same":
        if out and rng.random() < 0.5:
            if kind == "reverse":
                out.reverse()
            elif kind in ("front", "rotate"):
                out = out[-1:] + out[:-1]
            elif rng.random() < rate * 3:
                rng.shuffle(out)
        out = [c for c in out if rng.random() >= rate / 2]
        if d < depth and count[0] < n + 40 and rng.random() < (0.5 if kind == "front" else rate):
            count[0] += 1
            new = node(rng.choice(tags), "n%d" % count[0] if rng.random() < 0.6 and kind != "nokeys" else "-", rng.choice("abc"))
            out.insert(0 if kind == "front" else rng.randint(0, len(out)), new)
    return [tag, key, value, out]
def rows(t, d, out):
    out.append("%d %s %s %s" % (d, t[0], t[1], t[2]))
    for c in t[3]:
        rows(c, d + 1, out)
    return out
old = grow(n)
new = change(old, 0)
a = rows(old, 0, [])
b = rows(new, 0, [])[:1500]
print(len(a), len(b))
print("\n".join(a + b))
