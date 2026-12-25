import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n, s = A[1], A[2], A[3]
pairs = []
if kind == "random":
    pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(s)]
elif kind in ("pseudo", "chain", "ring", "loopchain", "trees", "bad", "double"):
    names = perm(n)
    at = 0
    while at < n and len(pairs) < s:
        size = n if kind in ("chain", "ring", "loopchain") else rng.randint(1, max(2, n // 3))
        part = names[at:at + size]
        at += len(part)
        k = len(part)
        ring = 1 if kind == "loopchain" else k if kind == "ring" else 2 if kind == "double" else rng.randint(1, k)
        ring = min(ring, k)
        links = []
        for i in range(ring, k):
            links.append((part[i], part[i - 1] if kind in ("chain", "loopchain") else part[rng.randrange(i)]))
        tree = kind == "trees" and rng.random() < 0.6
        if tree:
            links += [(part[i], part[i - 1]) for i in range(1, ring)]
        else:
            links += [(part[i], part[(i + 1) % ring]) for i in range(ring)]
        if len(pairs) + len(links) > s:
            break
        pairs += links
    if kind == "bad" and len(pairs) < s:
        v = pairs[0][0] if pairs else 1
        pairs.append((v, v))
    if not pairs:
        pairs = [(1, 1)]
pairs = [(a, b) if rng.random() < 0.5 else (b, a) for a, b in pairs]
if kind == "chain" or kind == "loopchain":
    if A[4] == 1:
        pairs.reverse()
else:
    rng.shuffle(pairs)
print(n, len(pairs))
for a, b in pairs:
    print(a, b)
