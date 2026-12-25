import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
es = set()
order = list(range(1, n + 1))
rng.shuffle(order)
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
