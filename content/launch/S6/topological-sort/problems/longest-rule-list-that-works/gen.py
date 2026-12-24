import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
order = list(range(1, n + 1))
rng.shuffle(order)
rules = []
if kind == "any":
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
