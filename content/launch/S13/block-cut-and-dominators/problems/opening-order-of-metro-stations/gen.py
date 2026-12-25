import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def net(n, m, kind):
    # a connected network of the given shape, with nearby extra tracks until there are m
    seen, out = set(), []

    def add(a, b):
        k = (min(a, b), max(a, b))
        if a != b and k not in seen:
            seen.add(k)
            out.append((a, b))

    if kind in ("path", "ring"):
        for i in range(2, n + 1):
            add(i - 1, i)
        if kind == "ring":
            add(n, 1)
    elif kind in ("star", "tree", "deep", "dense"):
        for i in range(2, n + 1):
            lo, hi = (1, 1) if kind == "star" else (max(1, i - 3), i - 1) if kind == "deep" else (1, i - 1)
            add(i, rng.randint(lo, hi))
    else:
        # rings glued at a station: chain (at the last one), hubs (at the first three), rings (anywhere)
        used = 1
        while used < n:
            a = used if kind == "chain" else rng.randint(1, min(used, 3)) if kind == "hubs" else rng.randint(1, used)
            k = min(n - used, rng.randint(1, 5))
            prev = a
            for x in range(used + 1, used + k + 1):
                add(prev, x)
                prev = x
            if k > 1:
                add(prev, a)
            used += k
    span = n if kind in ("tree", "dense", "star", "ring") else 3
    tries = 0
    while len(out) < m and tries < 20 * m:
        tries += 1
        a = rng.randint(1, n)
        add(a, min(n, a + rng.randint(1, span)))
    p = net.name = [0] + perm(n)
    rng.shuffle(out)
    return [(p[a], p[b]) if rng.random() < 0.5 else (p[b], p[a]) for a, b in out]


# ends: where s and t stand in the net before its stations get their numbers
n, m, kind, ends = A[1], A[2], A[3], A[4]
links = net(n, m, kind)
name = net.name
if ends == "far":
    s, t = 1, n
elif ends == "back":
    s, t = n, 1
elif ends == "near":
    s = rng.randint(1, min(2, n - 1))
    t = rng.randint(max(s + 1, n - 1), n)
elif ends == "next":
    s = rng.randint(1, n - 1)
    t = s + 1
else:
    s, t = rng.sample(range(1, n + 1), 2)
print(n, len(links), name[s], name[t])
for a, b in links:
    print(a, b)
