import random
import sys

# Args: seed n kind k [pairs]. kind: near, rand (random pairs), ladder (+1 and +2 steps),
# line (one long chain, deep), dead (a big ladder after player 2 that never reaches n).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
pairs = set()
if kind == "ladder":
    for u in range(1, n):
        pairs.add((u, u + 1))
        if u + 2 <= n:
            pairs.add((u, u + 2))
elif kind == "line":
    pairs = {(u, u + 1) for u in range(1, n)}
elif kind == "dead":
    pairs = {(1, 2), (1, n)}
    for u in range(2, n - 1):
        pairs.add((u, u + 1))
        if u + 2 <= n - 1:
            pairs.add((u, u + 2))
else:
    for _ in range(A[4]):
        u = rng.randint(1, n - 1)
        pairs.add((u, min(n, u + rng.randint(1, 3 if kind == "near" else n))))
pairs = sorted(pairs)
rng.shuffle(pairs)
print(n, len(pairs), k)
for u, v in pairs:
    print(u, v)
