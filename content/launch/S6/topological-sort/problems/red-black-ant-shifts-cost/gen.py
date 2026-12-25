import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
# Args: seed n m kind top. kind: random, stripe (one chain, colours alternate), blocks (one chain of long
# one-colour runs), black (the same, but the chain starts and ends with black), comb (many short chains).
order = list(range(1, n + 1))
rng.shuffle(order)
es = set()
colours = [rng.choice("RB") for _ in range(n)]
if kind == "stripe":
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
    for i, r in enumerate(order):
        colours[r - 1] = "RB"[i % 2]
elif kind in ("blocks", "black"):
    es = {(order[i], order[i + 1]) for i in range(n - 1)}
    runs, c = [], 0 if kind == "black" else rng.randrange(2)
    total = 0
    while total < n:
        size = rng.randint(2, 60)
        runs.append([c, size])
        total += size
        c = 1 - c
    if kind == "black" and len(runs) % 2 == 0:
        runs.append([0, 1])
    at = 0
    for c, size in runs:
        for r in order[at:at + size]:
            colours[r - 1] = "BR"[c]
        at += size
    if kind == "black":
        colours[order[-1] - 1] = "B"
elif kind == "comb":
    step = rng.randint(5, 12)
    es = {(order[i], order[i + 1]) for i in range(n - 1) if (i + 1) % step}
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
