import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def word(taken):
    while True:
        w = "".join(rng.choice("abcdehiklmnorstuw") for _ in range(rng.randint(1, 3)))
        if w not in taken:
            taken.add(w)
            return w


for _ in range(t):
    big = kind in ("full", "deep")
    p = size if big else rng.randint(1, size)
    share = {"plain": 0.0, "tied": 0.6, "full": 0.2, "deep": 0.2}.get(kind, 0.3)
    taken = [set() for _ in range(p)]
    ways = [1] + [0] * (p - 1)
    depth = [1] * p
    into = [[] for _ in range(p)]
    for q in range(1, p):
        lo = max(0, q - 3) if kind == "deep" else 0
        at = [i for i in range(lo, q) if depth[i] < 28] or [0]
        first = rng.choice(at)
        homes = [first]
        if rng.random() < share / 2 and sum(ways) < size * 2:
            homes.append(rng.choice(at))
        for h in homes:
            if h != first or len(into[q]) == 0 or not big:
                into[q].append(h)
                ways[q] += ways[h]
                depth[q] = max(depth[q], depth[h] + 1)
    lines, sheets, pool, notes = [], [], [], []
    for q in range(1, p):
        for h in into[q]:
            lines.append(["inner", h, q])
    for q in range(p):
        for _ in range(rng.randint(0, 2) if ways[q] < 40 else 0):
            if kind == "bare" and rng.random() < 0.9:
                continue
            if pool and rng.random() < share:
                w = rng.choice(pool)
            else:
                w = len(sheets)
                sheets.append([rng.choice([1, 2, 3, 5, 8, 64 if big else 4]) for _ in range(rng.randint(0, 3))])
                pool.append(w)
            lines.append(["weight", q, w])
        if rng.random() < 0.3 and ways[q] < 40:
            lines.append(["note", q, len(sheets)])
            sheets.append([rng.randint(1, 9) for _ in range(rng.randint(0, 1))])
    if not sheets:
        sheets.append([2, 3])
        lines.append(["note", 0, 0])
    rng.shuffle(lines)
    lines = [[k, str(o), word(taken[o]), str(w)] for k, o, w in lines]
    chance = {"tied": 0.25, "plain": 0.3, "warm": 0.0}.get(kind, 0.15)
    cold = [1 if rng.random() < chance else 0 for _ in range(p)]
    out.append("%d %d %d" % (len(sheets), p, len(lines)))
    out += [" ".join(map(str, [len(z)] + z)) for z in sheets]
    out.append(" ".join(map(str, cold)))
    out += [" ".join(l) for l in lines]
print("\n".join(out))
