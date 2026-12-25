import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
pilots, planes = perm(n), perm(n)
bans = []
if kind == "path":
    for i in range(n):
        bans.append((i, i))
        if i + 1 < n:
            bans.append((i, i + 1))
elif kind == "ring":
    for i in range(n):
        bans.append((i, i))
        bans.append((i, (i + 1) % n))
elif kind in ("squares", "hexes"):
    k = 2 if kind == "squares" else 3
    for i in range(0, n - n % k, k):
        for j in range(k):
            bans.append((i + j, i + j))
            bans.append((i + j, i + (j + 1) % k))
elif kind == "single":
    bans = [(i, i) for i in range(n)]
elif kind == "full":
    a, b = perm(n), perm(n)
    bans = [(i, a[i] - 1) for i in range(n)] + [(i, b[i] - 1) for i in range(n)]
else:
    a, b = perm(n), perm(n)
    bans = [(i, a[i] - 1) for i in range(n)] + [(i, b[i] - 1) for i in range(n)]
    bans = [x for x in bans if rng.random() < 0.6]
bans = sorted(set(bans))
rng.shuffle(bans)
print(n, len(bans))
for x, y in bans:
    print(pilots[x], planes[y])
