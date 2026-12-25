import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m = A[1], A[2], A[3]
es = []
def tree(vs, par):
    for i in range(1, len(vs)):
        if par == "path":
            j = i - 1
        elif par == "star":
            j = 0
        else:
            j = rng.randrange(i)
        es.append((vs[j], vs[i]))
ids = list(range(1, n + 1))
rng.shuffle(ids)
if kind == "random":
    for _ in range(m):
        a, b = rng.sample(ids, 2)
        es.append((a, b))
elif kind in ("forest", "unicyclic"):
    k = rng.randint(1, 3)
    cuts = sorted(rng.sample(range(2, n - 1), k - 1)) if k > 1 and n > 5 else []
    for lo, hi in zip([0] + cuts, cuts + [n]):
        part = ids[lo:hi]
        tree(part, "random")
        if kind == "unicyclic" and len(part) > 1:
            es.append(tuple(rng.sample(part, 2)))
elif kind in ("tail", "tail_first", "stars"):
    ring = rng.randint(2, max(2, n // 2))
    if kind == "tail_first":
        ids = list(range(1, n + 1))
    core = ids[n - ring:]
    rest = ids[: n - ring]
    for i in range(ring):
        es.append((core[i], core[(i + 1) % ring]))
    last = core[0]
    for i, x in enumerate(rest):
        if kind == "stars":
            es.append((x, rng.choice(core)))
        else:
            es.append((x, rest[i + 1] if i + 1 < len(rest) else core[0]))
elif kind == "two_cycles":
    third = max(2, n // 3)
    a = ids[:third]
    b = ids[third:2 * third]
    mid = ids[2 * third:]
    for c in (a, b):
        for i in range(len(c)):
            es.append((c[i], c[(i + 1) % len(c)]))
    chain = [a[0]] + mid + [b[0]]
    for i in range(len(chain) - 1):
        es.append((chain[i], chain[i + 1]))
elif kind == "parallel":
    tree(ids, "random")
    for _ in range(max(1, m - n + 1)):
        es.append(rng.choice(es))
elif kind in ("path", "star"):
    if kind == "path":
        ids = list(range(1, n + 1))
    tree(ids, kind)
elif kind == "pathloop":
    ids = list(range(1, n + 1))
    tree(ids, "path")
    es.append((ids[-1], ids[-2]))
es = es[:m] if kind == "random" else es[:60000]
rng.shuffle(es)
print(n, len(es))
for a, b in es:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
