import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()
colours = [rng.choice("RB") for _ in range(n)]
if kind == "stripe":
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
    for i, r in enumerate(order):
        colours[r - 1] = "RB"[i % 2]
else:
    while len(es) < min(m, n * (n - 1) // 2):
        i, j = sorted(rng.sample(range(n), 2))
        es.add((order[i], order[j]))
es = sorted(es)
rng.shuffle(es)
print(n, len(es), rng.randint(1, top), rng.randint(1, top))
print("".join(colours))
for u, v in es:
    print(u, v)
