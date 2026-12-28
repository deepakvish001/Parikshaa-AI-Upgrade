import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, plays, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep", "zero")
    m = n if full else rng.randint(2, n)
    p = plays if full else rng.randint(1, plays)
    width = 6 if kind == "full" else 30 if kind == "zero" else 2 if kind == "deep" else rng.randint(2, 5)
    par, kids, depth = [-1], [0], [0]
    open_ = [0]
    for i in range(1, m):
        if kind == "deep":
            q = max(open_, key=lambda x: (depth[x] if depth[x] < 58 else -1, x)) if rng.random() < 0.6 else rng.choice(open_)
        elif full:
            q = open_[0]
        else:
            q = rng.choice(open_[-6:])
        par.append(q)
        kids[q] += 1
        kids.append(0)
        depth.append(depth[q] + 1)
        if kids[q] >= width:
            open_.remove(q)
        if depth[i] < 60:
            open_.append(i)
    who = [0 if kind != "divya" and rng.random() < 0.6 else 1]
    for i in range(1, m):
        again = rng.random() < (0 if kind == "turns" else 0.25)
        who.append(who[par[i]] if again else 1 - who[par[i]])
    res = [rng.choice([-1, 0, 1]) if kind != "sharp" else rng.choice([-1, 1]) for _ in range(m)]
    c = rng.choice(["0.5", "1", "1.41", "0.3", "2"]) if kind != "zero" else "0"
    if not full and rng.random() < 0.1:
        c = "0"
    out += ["%d %d %s" % (m, p, c), " ".join(map(str, par)), " ".join(map(str, who)), " ".join(map(str, res))]
print("\n".join(out))
