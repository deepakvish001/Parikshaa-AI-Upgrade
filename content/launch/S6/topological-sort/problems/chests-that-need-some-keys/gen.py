# Args: n m kind. kind: random, path, down (each chest unlocks the next smaller one), star (one chest
# unlocks many), extra (far more keys than needed), ring (a long circle broken by one outside key)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
es = set()
order = list(range(1, n + 1))
rng.shuffle(order)


def show(rules, need):
    rng.shuffle(rules)
    print(n, len(rules))
    print(*need)
    for u, v in rules:
        print(u, v)
    sys.exit()


if kind == "down":
    chain = [(i + 1, i) for i in range(1, min(n, m + 1))]
    show(chain, [1 if c < min(n, m + 1) else 0 for c in range(1, n + 1)])
if kind == "star":
    hub = rng.randint(n // 2, n)
    others = [c for c in range(1, n + 1) if c != hub]
    rng.shuffle(others)
    first = others[: m // 2]
    rules = [(hub, c) for c in first]
    # each of those unlocks one more chest, some numbered below the ones still waiting
    rules += [(u, v) for u, v in zip(first, others[m // 2 : m // 2 + m - len(first)])]
    need = [0] * n
    for u, v in rules:
        need[v - 1] = 1
    for c in others:
        if not need[c - 1] and c != hub:
            need[c - 1] = 1
    show(rules, need)
if kind == "extra":
    keyed = order[:300]
    free = order[300:600]
    pairs = [(u, v) for u in free for v in keyed]
    rng.shuffle(pairs)
    need = [1] * n
    for c in free:
        need[c - 1] = 0
    for c in keyed:
        need[c - 1] = rng.randint(1, 3)
    show(pairs[:m], need)
if kind == "ring":
    size = min(n - 1, m - 1)
    ring = order[:size]
    rules = [(ring[i], ring[(i + 1) % size]) for i in range(size)]
    rules.append((order[size], ring[rng.randrange(size)]))
    need = [n] * n
    for c in ring:
        need[c - 1] = 1
    need[order[size] - 1] = 0
    show(rules, need)
if kind == "path":
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
else:
    while len(es) < min(m, n * (n - 1)):
        es.add(tuple(rng.sample(range(1, n + 1), 2)))
es = sorted(es)
rng.shuffle(es)
held = [0] * (n + 1)
for u, v in es:
    held[v] += 1
need = []
for c in range(1, n + 1):
    r = rng.random()
    if kind == "path":
        need.append(1 if held[c] else 0)
    elif r < 0.2 or not held[c]:
        need.append(0 if r < 0.6 else rng.randint(1, min(2, n)))
    elif r < 0.9:
        need.append(rng.randint(1, max(1, (held[c] + 1) // 2)))
    else:
        need.append(min(n, held[c] + rng.randint(0, 1)))
print(n, len(es))
print(*need)
for u, v in es:
    print(u, v)
