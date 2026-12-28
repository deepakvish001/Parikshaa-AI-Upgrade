import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
big = kind in ("full", "tiebig")
for _ in range(t):
    v = V if big else rng.randint(1, V)
    m = n if big else rng.randint(1, n)
    letters = "aeiknprst" if big or kind == "long" else "ab" if kind == "ab" else "abc"
    lo, hi = (4, 11) if big or kind == "long" else (1, 4)
    names, seen = [], set()
    while len(names) < v:
        w = "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))
        if w not in seen:
            seen.add(w)
            names.append(w)
    top = {"full": 1000, "tiebig": 1, "tie": 1, "ab": 2}.get(kind, rng.choice([3, 20, 1000]))
    slip = rng.randint(0, 1) if kind in ("tie", "tiebig") else rng.randint(1, max(2, top // 2))
    far = rng.randint(1, 3) if big else rng.randint(0, 2)
    if kind == "alien":
        far = 0
    out += ["%d %d %d %d" % (v, m, slip, far), " ".join(names)]
    for a in range(v + 1):
        out.append(" ".join(str(rng.randint(0, top)) for _ in range(v + 1)))
    typed = []
    for _ in range(m):
        w = list(rng.choice(names))
        for _ in range(rng.randint(0, 2) + (2 if kind == "alien" else 0)):
            what = rng.randint(0, 3)
            i = rng.randrange(len(w))
            if what == 0 and len(w) < 12:
                w.insert(i, rng.choice(letters))
            elif what == 1 and len(w) > 1:
                w.pop(i)
            elif what == 2:
                w[i] = rng.choice(letters)
            elif i > 0:
                w[i - 1], w[i] = w[i], w[i - 1]
        typed.append("".join(w))
    out.append(" ".join(typed))
print("\n".join(out))
