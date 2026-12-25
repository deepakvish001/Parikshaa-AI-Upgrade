import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
top = 10**9 if kind.startswith("big") else max(40, 2 * m)
if kind == "bigline":
    pos = [i * 90000 for i in range(m)]
elif kind == "bigcluster":
    pos = rng.sample(range(0, 10**6), m // 2) + rng.sample(range(10**9 - 10**6, 10**9), m - m // 2)
else:
    pos = rng.sample(range(0, top + 1), m)
if kind in ("asc", "bigasc"):
    pos.sort()
elif kind == "desc":
    pos.sort(reverse=True)
else:
    rng.shuffle(pos)
print(m, q)
print(*pos)
spots = sorted(pos)
step = top // max(1, m)
for j in range(q):
    l, r = sorted((rng.randint(0, top), rng.randint(0, top)))
    mode = rng.random()
    if mode < 0.4 and m > 1:
        i = rng.randrange(m)
        k = min(m - 1, i + rng.randint(0, 8 if kind.startswith("big") else 4))
        l, r = spots[i], spots[k]
        l = max(0, l - rng.randint(0, step // 2 + 1))
        r = min(top, r + rng.randint(0, step // 2 + 1))
    if kind in ("bigwide", "bigline", "bigcluster"):
        l, r = rng.randint(0, top // 100), rng.randint(top - top // 100, top)
        if kind == "bigline":
            r = pos and min(10**9, spots[-1] + rng.randint(0, 90000))
    inside = [v for v in (pos[:rng.randint(1, m)] if m <= 200 else []) if l <= v <= r]
    if inside and mode < 0.8:
        inside.sort()
        need = max(inside[0] - l, r - inside[-1])
        for a, b in zip(inside, inside[1:]):
            need = max(need, (b - a + 1) // 2)
        g = max(0, need - rng.choice([0, 0, 0, 1]))
    elif kind == "bigcluster":
        g = rng.choice([10**9, 5 * 10**8, 499000000, rng.randint(0, 10**9)])
    elif kind == "bigline":
        g = rng.choice([45000, 90000, 44999, l, 10**9])
    else:
        g = rng.randint(0, 3 * step + 2) if rng.random() < 0.6 else rng.randint(0, max(1, (r - l) // 2))
        if kind in ("bigwide", "bigasc"):
            g = rng.randint(step, 12 * step)
    print(l, r, min(g, 10**9))
