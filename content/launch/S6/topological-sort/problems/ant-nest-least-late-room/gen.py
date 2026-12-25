# Args: n m kind top. kind: random, path, ring, hidden (urgent rooms behind relaxed ones), ties (very
# few deadlines), zero (all deadlines 0), tail (circle at the end of a chain), calm (nobody has to be late)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()


def show(rules, t, d):
    rng.shuffle(rules)
    print(n, len(rules))
    print(*t)
    print(*d)
    for u, v in rules:
        print(u, v)
    sys.exit()


if kind in ("hidden", "ties", "zero", "tail", "calm"):
    t = [rng.randint(1, top) for _ in range(n)]
    total = sum(t)
    chain = [(order[i], order[i + 1]) for i in range(n - 1)]
    if kind == "hidden":
        # pairs: a room with a very late deadline must come before a very urgent one
        d = [0] * n
        for i in range(0, n - 1, 2):
            d[order[i]-1] = total
            d[order[i + 1]-1] = rng.randint(0, total // 20)
        for i in range(n):
            if not d[i] and rng.random() < 0.5:
                d[i] = rng.randint(total // 4, total // 2)
        show([(order[i], order[i + 1]) for i in range(0, n - 1, 2)], t, d)
    if kind == "zero":
        show(chain[:m], t, [0] * n)
    if kind == "tail":
        show(chain + [(order[-1], order[-3])], t, [rng.randint(0, total) for _ in range(n)])
    pairs = set()
    while len(pairs) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        pairs.add((order[i], order[j]))
    if kind == "ties":
        d = [rng.choice((total // 3, total // 2)) for _ in range(n)]
    else:
        d = [total + rng.randint(0, total) for _ in range(n)]
    show(sorted(pairs), t, d)
if kind == "path":
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
if kind == "ring" and es:
    u, v = es[rng.randrange(len(es))]
    es = sorted(set(es) | {(v, u)})
rng.shuffle(es)
t = [rng.randint(1, top) for _ in range(n)]
total = sum(t)
print(n, len(es))
print(*t)
print(*[rng.randint(0, total) for _ in range(n)])
for u, v in es:
    print(u, v)
