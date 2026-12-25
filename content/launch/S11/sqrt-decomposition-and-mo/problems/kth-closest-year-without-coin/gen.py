import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, m, n, q = A[1], A[2], A[3], A[4]
size = 224
if kind == "full":
    n = m
    years = perm(m)
elif kind == "ends":
    n = m - 2
    years = list(range(2, m))
    rng.shuffle(years)
elif kind == "two":
    pair = [rng.randint(1, m), rng.randint(1, m)]
    years = [rng.choice(pair) for _ in range(n)]
elif kind == "sym":
    mid = (m + 1) // 2
    hole = set()
    for d in range(1, mid):
        if rng.random() < (0.4 if m < 100 else 0.002):
            hole.add(mid - d)
            hole.add(mid + d)
    years = [y for y in range(1, m + 1) if y not in hole]
    n = len(years)
elif kind == "borders":
    hole = set()
    for c in range(size, m + 1, size):
        hole.update([c - 1, c, c + 1])
    hole.add(m)
    years = [y for y in range(1, m + 1) if y not in hole]
    n = len(years)
elif kind == "crowd":
    years = [rng.randint(1, m) for _ in range(max(n, 3 * m if m < 100 else n))]
    n = len(years)
else:
    years = arr(n, 1, m)
have = {}
for y in years:
    have[y] = have.get(y, 0) + 1
bag = list(years)
gaps = m - len(have)
events = []
for i in range(q):
    r = rng.random()
    if kind in ("full", "ends", "sym", "borders"):
        ask = r < 0.9
    else:
        ask = r < 0.45
    if ask or i == q - 1:
        x = rng.randint(1, m)
        k = rng.randint(1, max(1, min(m, gaps + 1)))
        if kind in ("full", "ends"):
            x = max(1, min(m, m // 2 + rng.randint(-20, 20)))
            k = rng.randint(1, max(1, min(m, gaps)))
        if kind == "sym":
            x = (m + 1) // 2
        if kind == "borders":
            x = max(1, min(m, size * rng.randint(0, m // size) + rng.randint(-2, 2)))
            k = rng.choice([1, 2, 3, 4, max(1, gaps - 1), max(1, gaps)])
            k = min(k, m)
        if kind in ("edge", "sparse"):
            x = rng.choice([1, m])
            k = rng.choice([1, max(1, min(m, gaps)), max(1, min(m, gaps + 1))])
        events.append("3 %d %d" % (x, k))
    elif (rng.random() < 0.5 and bag) or kind == "drain" and bag:
        j = rng.randrange(len(bag))
        bag[j], bag[-1] = bag[-1], bag[j]
        y = bag.pop()
        have[y] -= 1
        if have[y] == 0:
            del have[y]
            gaps += 1
        events.append("2 %d" % y)
    else:
        y = rng.choice(bag) if bag and rng.random() < 0.4 else rng.randint(1, m)
        if y not in have:
            gaps -= 1
        have[y] = have.get(y, 0) + 1
        bag.append(y)
        events.append("1 %d" % y)
print(m, n, q)
print(*years)
print("\n".join(events))
