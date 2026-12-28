import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
vocab = ["gate", "4", "cab", "rs", "250", "driver", "ravi", "late", "min", "12", "no", "pay", "cash"]
fill = ["the", "a", "is", "at", "your"]
marks = [" ", " ", " ", "-", ", ", "! ", "?", ". ", "/"]
if kind == "big":
    vocab = vocab + ["w%d" % i for i in range(60)]


def text(words):
    out = ""
    for w in words:
        style = rng.random()
        out += (w.upper() if style < 0.15 else w.capitalize() if style < 0.4 else w) + rng.choice(marks)
    return " ".join(out.split())


out = [str(t)]
for _ in range(t):
    r = rng.randint(1, 6 if kind != "big" else 3)
    pool = vocab[:3] if kind == "repeat" else vocab
    m = n if kind == "big" else rng.randint(0, n)
    base = [rng.choice(pool + (fill if kind != "bare" else [])) for _ in range(m)]
    f = [w for w in fill if rng.random() < 0.6]
    if kind == "bare":
        f = f + [w for w in vocab if rng.random() < 0.5]
    out += [str(r), ":" + " ".join(f), ":" + text(base)]
    for _ in range(r):
        w = list(base)
        what = rng.random()
        if what < 0.3:
            rng.shuffle(w)
        elif what < 0.85:
            w = [x for x in w if rng.random() < 0.7] + [rng.choice(pool) for _ in range(rng.randint(0, 3))]
        elif what < 0.93:
            w = [x for x in w if x not in f]
        else:
            w = [rng.choice(pool) for _ in range(rng.randint(0, n))]
        out.append(":" + text(w))
print("\n".join(out))
