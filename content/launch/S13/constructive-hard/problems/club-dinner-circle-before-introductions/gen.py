import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind, stop = A[1], A[2], A[3], A[4]
# start with everybody friends and take friendships away while the rule could give them back
line = perm(n)
q = min(q, n - 1)
if kind.endswith("chain"):
    partners = [(line[i], line[i + 1]) for i in range(q)]
elif q <= n // 2:
    partners = [(line[2 * i], line[2 * i + 1]) for i in range(q)]
else:
    partners = [(line[i], line[i + 1]) for i in sorted(rng.sample(range(n - 1), q))]
keep = {frozenset(p) for p in partners}
need = n + q
known = [n - 1] * (n + 1)
rank = [0] + perm(n)
if kind.startswith("order"):
    rank = list(range(n + 1))
every = [(x, y) for x in range(1, n + 1) for y in range(x + 1, n + 1)]
low = lambda p: min(rank[p[0]], rank[p[1]])
high = lambda p: max(rank[p[0]], rank[p[1]])
if kind.startswith("lonely"):
    every.sort(key=lambda p: (low(p), high(p)))
elif kind.startswith("steps") or kind.startswith("order"):
    every.sort(key=lambda p: (low(p), -high(p)))
else:
    rng.shuffle(every)
gone = set()
for p in every:
    if len(gone) == stop:
        break
    if frozenset(p) not in keep and known[p[0]] + known[p[1]] - 2 >= need:
        gone.add(p)
        known[p[0]] -= 1
        known[p[1]] -= 1
friends = [p for p in every if p not in gone]
rng.shuffle(friends)
print(n, len(friends), q)
for x, y in friends + partners:
    print(*((x, y) if rng.random() < 0.5 else (y, x)))
