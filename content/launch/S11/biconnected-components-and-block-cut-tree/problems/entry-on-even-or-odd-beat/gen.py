import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def make(n, kind, extra=0):
    E = []
    if kind in ("path", "line"):
        E = [(i, i + 1) for i in range(1, n)]
    elif kind == "tree":
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    elif kind == "star":
        E = [(1, i) for i in range(2, n + 1)]
    elif kind == "ring":
        E = [(i, i + 1) for i in range(1, n)] + ([(n, 1)] if n > 2 else [])
    elif kind in ("random", "dense"):
        E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
        more = extra if extra else (rng.randint(0, n) if kind == "random" else 2 * n)
        for _ in range(more):
            if n > 1:
                E.append(tuple(rng.sample(range(1, n + 1), 2)))
    else:
        used = 1
        while used < n:
            a = used if kind == "chain" else 1 if kind == "flower" else rng.randint(1, used)
            s = min(n - used, 2 if kind == "chain" else rng.randint(1, 4))
            ring = [a] + list(range(used + 1, used + s + 1))
            E += [(ring[i], ring[i + 1]) for i in range(s)]
            if s > 1:
                E.append((ring[-1], a))
                if s > 2 and rng.random() < 0.4:
                    E.append((ring[0], ring[2]))
            used += s
    name = list(range(1, n + 1))
    if kind != "line":
        rng.shuffle(name)
    out, seen = [], set()
    for a, b in E:
        key = (min(a, b), max(a, b))
        if key in seen:
            continue
        seen.add(key)
        x, y = name[a - 1], name[b - 1]
        out.append((x, y) if rng.random() < 0.5 else (y, x))
    if kind != "line":
        rng.shuffle(out)
    return out

n, q, kind = A[1], A[2], A[3]
big = n > 1000
E = []
if kind == "bipartite":
    E = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    side = [0] * (n + 1)
    for p, c in E:
        side[c] = 1 - side[p]
    ones = [i for i in range(1, n + 1) if side[i]]
    zeros = [i for i in range(1, n + 1) if not side[i]]
    have = set(E)
    for _ in range(n // 3 + 1):
        a, b = rng.choice(zeros), rng.choice(ones)
        if (a, b) not in have and (b, a) not in have:
            have.add((a, b))
            E.append((a, b))
elif kind == "lollipop":
    E = [(i, i + 1) for i in range(1, n)]
    if n > 2:
        E.append((n - 2, n))
elif kind == "evens":
    used = 1
    while used + 3 <= n:
        a = used if rng.random() < 0.9 else rng.randint(1, used)
        E += [(a, used + 1), (used + 1, used + 2), (used + 2, used + 3), (used + 3, a)]
        used += 3
    while used < n:
        E.append((used, used + 1))
        used += 1
else:
    E = make(n, kind)[:40000]
if kind in ("bipartite", "lollipop", "evens") and not (big and kind == "lollipop"):
    name = list(range(1, n + 1))
    rng.shuffle(name)
    E = [(name[a - 1], name[b - 1]) for a, b in E]
print(n, len(E), q)
for a, b in E:
    print(a, b)
for i in range(q):
    if big and kind in ("line", "lollipop"):
        print(rng.randint(1, 3), n - rng.randint(0, 3))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
