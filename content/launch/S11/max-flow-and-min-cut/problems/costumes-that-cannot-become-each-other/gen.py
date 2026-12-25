import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
pairs = set()
if kind == "random":
    for _ in range(m):
        a, b = sorted(rng.sample(range(n), 2)) if n > 1 else (0, 0)
        if a != b:
            pairs.add((a, b))
elif kind == "path":
    pairs = {(i, i + 1) for i in range(n - 1)}
elif kind == "hubs":
    size = A[4]
    for s in range(0, n - size + 1, size):
        hub = s + size // 2
        pairs |= {(x, hub) for x in range(s, hub)}
        pairs |= {(hub, y) for y in range(hub + 1, s + size)}
elif kind == "lanes":
    width = A[4]
    pairs = {(i, i + width) for i in range(n - width)}
    for _ in range(m - len(pairs)):
        a, b = sorted(rng.sample(range(n), 2))
        if b - a > 2 * width:
            pairs.add((a, b))
else:
    cut = A[4]
    for _ in range(m):
        pairs.add((rng.randrange(cut), rng.randrange(cut, n)))
pairs = sorted(pairs)
rng.shuffle(pairs)
pairs = pairs[:m]
name = list(range(1, n + 1))
rng.shuffle(name)
print(n, len(pairs))
for a, b in pairs:
    print(name[a], name[b])
