# Args: n m kind top. kind: random, any, path, back, ring, ladder (diamonds), tail (circle at the end
# of a long chain), hub (one room with very many parents and children), parts (many separate chains)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()


def show(rules):
    rng.shuffle(rules)
    print(n, len(rules))
    print(*[rng.randint(1, top) for _ in range(n)])
    for u, v in rules:
        print(u, v)
    sys.exit()


if kind == "ladder":
    # two rooms in every layer, both before both rooms of the next one: 2^layers ways through
    show([(order[a], order[b]) for k in range(0, n - 3, 2) for a in (k, k + 1) for b in (k + 2, k + 3)][:m])
if kind == "tail":
    show([(order[i], order[i + 1]) for i in range(n - 1)] + [(order[-1], order[-3])])
if kind == "hub":
    half = n // 2
    show([(order[i], order[half]) for i in range(half)] + [(order[half], order[i]) for i in range(half + 1, n)])
if kind == "parts":
    rules, k = [], 0
    while k + 1 < n and len(rules) < m:
        size = rng.randint(1, 400)
        rules += [(order[i], order[i + 1]) for i in range(k, min(k + size, n) - 1)]
        k += size
    show(rules[:m])
if kind in ("path", "back", "ring"):
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
    if kind == "ring":
        es.add((order[-1], order[0]))
elif kind == "any":
    while len(es) < min(m, n * (n - 1)):
        es.add(tuple(rng.sample(range(1, n + 1), 2)))
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
rng.shuffle(es)
if kind == "back":
    pos = {r: i for i, r in enumerate(order)}
    es.sort(key=lambda e: -pos[e[0]])
print(n, len(es))
print(*[rng.randint(1, top) for _ in range(n)])
for u, v in es:
    print(u, v)
