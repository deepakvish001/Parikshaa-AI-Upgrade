import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
AL = "abcdefghijklmnopqrstuvwxyz "


def chain():
    out = {}
    for a in "^" + AL:
        w = [rng.random() ** 6 for _ in AL]
        s = sum(w)
        out[a] = [x / s for x in w]
    return out


def line(T, n):
    s, prev = [], "^"
    while len(s) < n:
        c = rng.choices(AL, T[prev])[0]
        if c == " " and (not s or s[-1] == " "):
            continue
        s.append(c)
        prev = c
    return "".join(s).strip()


out = [str(t)]
for _ in range(t):
    L = rng.randint(2, 6)
    lam = 0.6 if kind == "close" else 0.8
    base = chain()
    langs = []
    for _ in range(L):
        own = chain()
        langs.append({a: [(1 - lam) * x + lam * y for x, y in zip(base[a], own[a])] for a in base})
    if kind == "sparse":
        n = L * rng.randint(1, 2)
    else:
        n = rng.randint(L, max(L, size))
    labels = list(range(L)) + [rng.randrange(L) for _ in range(n - L)]
    rng.shuffle(labels)
    m = rng.randint(1, size) if kind != "full" else size
    lo, hi = (250, 300) if kind == "long" else ((10, 30) if kind == "sparse" else (6, 20))
    out.append("%d %d %d" % (L, n, m))
    for lab in labels:
        out.append("%d %s" % (lab, line(langs[lab], rng.randint(20, 60))))
    for _ in range(m):
        out.append(line(langs[rng.randrange(L)], rng.randint(lo, hi)))
print("\n".join(out))
