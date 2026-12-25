import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
# Args: seed n m kind. kind: any, mid, late, path, dag (the whole list works), deep (one long chain, then
# the closing rule), dup (a few rules repeated many times before the break), early (breaks in the first rules).
order = list(range(1, n + 1))
rng.shuffle(order)
rules = []
if kind == "deep":
    rules = [(order[i], order[i + 1]) for i in range(n - 1)]
    rng.shuffle(rules)
    rules.append((order[-1], order[0]))
elif kind == "dup":
    base = [tuple(order[i] for i in sorted(rng.sample(range(n), 2))) for _ in range(max(1, m // 10))]
    rules = [base[rng.randrange(len(base))] for _ in range(m - 1)]
    u, v = rules[rng.randrange(len(rules) // 2, len(rules))] if rules else (order[0], order[1])
    rules.append((v, u))
elif kind == "early":
    u, v = order[0], order[1]
    rules = [(u, v), (v, u)]
    while len(rules) < m:
        i, j = sorted(rng.sample(range(n), 2))
        rules.append((order[i], order[j]))
    k = rng.randint(2, 6)
    rules = rules[2:k + 2] + rules[:2] + rules[k + 2:]
elif kind == "any":
    for _ in range(m):
        rules.append(tuple(rng.sample(range(1, n + 1), 2)))
else:
    if kind in ("late", "path"):
        rules = [(order[i], order[i + 1]) for i in range(n - 1)]
    while len(rules) < m - 1:
        i, j = sorted(rng.sample(range(n), 2))
        rules.append((order[i], order[j]))
    rng.shuffle(rules)
    if kind == "late" and len(rules) >= n - 1:
        rules.append((order[-1], order[0]))
    elif kind == "mid" and rules:
        u, v = rules[rng.randrange(len(rules))]
        rules.insert(rng.randrange(len(rules) + 1), (v, u))
    rules = rules[:m]
print(n, len(rules))
for u, v in rules:
    print(u, v)
