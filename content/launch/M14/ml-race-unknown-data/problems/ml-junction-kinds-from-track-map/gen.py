import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def make_case(seed, kind, n, k, known):
    r = random.Random(seed)
    name = list(range(k))
    r.shuffle(name)
    pairs = 1 if kind == 2 or k == 3 else k // 2
    partner = list(range(k))
    for i in range(0, 2 * pairs, 2):
        partner[name[i]], partner[name[i + 1]] = name[i + 1], name[i]
    kinds = [i % k for i in range(n)]
    r.shuffle(kinds)
    where = [[i for i in range(n) if kinds[i] == c] for c in range(k)]
    stray = 0.02 if kind == 0 else 0.25
    links = set()
    want = 4 * n
    while len(links) < want:
        u = r.randrange(n)
        v = r.randrange(n) if r.random() < stray else r.choice(where[partner[kinds[u]]])
        if u != v:
            links.add((min(u, v), max(u, v)))
    links = sorted(links)
    r.shuffle(links)
    told = set()
    for c in range(k):
        told.update(r.sample(where[c], known))
    rows = [" ".join(str(kinds[i]) if i in told else "-1" for i in range(n)), str(len(links)), " ".join("%d %d" % e for e in links)]
    return rows, [kinds[i] for i in range(n) if i not in told]


seed, t, n, k, r, kind = A
print(t)
for _ in range(t):
    s = rng.randint(1, 2) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), s, n, k, r)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
