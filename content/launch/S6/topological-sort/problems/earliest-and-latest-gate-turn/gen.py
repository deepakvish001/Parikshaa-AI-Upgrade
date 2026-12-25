# Args: n m kind. kind: random, chain, ladder (diamonds), parts (separate chains), back (one chain,
# rules listed from its end), halves (every rule goes from the first half to the second)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()


def show(rules):
    print(n, len(rules))
    for u, v in rules:
        print(u, v)
    sys.exit()


if kind == "ladder":
    rules = [(order[a], order[b]) for k in range(0, n - 3, 2) for a in (k, k + 1) for b in (k + 2, k + 3)][:m]
    rng.shuffle(rules)
    show(rules)
if kind == "parts":
    rules, k = [], 0
    while k + 1 < n and len(rules) < m:
        size = rng.randint(1, 600)
        rules += [(order[i], order[i + 1]) for i in range(k, min(k + size, n) - 1)]
        k += size
    rng.shuffle(rules)
    show(rules[:m])
if kind == "back":
    show([(order[i], order[i + 1]) for i in range(min(n - 1, m) - 1, -1, -1)])
if kind == "halves":
    pairs = set()
    while len(pairs) < m:
        pairs.add((order[rng.randrange(n // 2)], order[rng.randrange(n // 2, n)]))
    rules = sorted(pairs)
    rng.shuffle(rules)
    show(rules)
if kind == "chain":
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
while len(es) < min(m, n * (n - 1) // 2):
    i, j = sorted(rng.sample(range(n), 2))
    es.add((order[i], order[j]))
es = sorted(es)
rng.shuffle(es)
print(n, len(es))
for u, v in es:
    print(u, v)
