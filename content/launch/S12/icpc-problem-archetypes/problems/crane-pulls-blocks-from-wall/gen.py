import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
from bisect import bisect_left, bisect_right
blocks = []


def holds(below, l, r):
    a = bisect_right(below[1], l)
    z = bisect_left(below[0], r) - 1
    if a > z:
        return False
    return 2 * max(l, below[0][a]) <= l + r <= 2 * min(r, below[1][z])


def layers(count, width, longest, gap):
    below = None
    h = 1
    while len(blocks) < count:
        row = ([], [])
        x = rng.randint(0, gap)
        tries = 0
        while x < width and len(blocks) < count:
            r = x + rng.randint(1, longest)
            if r <= width and (h == 1 or holds(below, x, r)):
                blocks.append((h, x, r))
                row[0].append(x)
                row[1].append(r)
                x = r + rng.randint(0, gap)
            else:
                x += 1
                tries += 1
        if not row[0]:
            break
        below = row
        h += 1


orders = None
if kind == "small":
    layers(n, rng.randint(6, 16), rng.randint(2, 7), rng.randint(0, 2))
elif kind == "tight":
    layers(n, 9, 4, 0)
elif kind == "random":
    layers(n, 10**9, 10**6 * 2, 10**5)
elif kind == "narrow":
    layers(n, 1200, 9, 1)
elif kind == "tower":
    blocks = [(h, 10**9 - 3, 10**9) for h in range(1, n + 1)]
    orders = [n, n] + list(range(1, n - 1))
elif kind == "brick":
    wide = int(n ** 0.5) + 1
    h = 1
    while len(blocks) < n:
        shift = (h - 1) % 2
        for k in range(wide - shift):
            if len(blocks) < n:
                blocks.append((h, 4 * k + 2 * shift, 4 * k + 2 * shift + 4))
        h += 1
elif kind == "beam":
    m = n // 2
    blocks = [(1, k, k + 1) for k in range(m)]
    blocks.append((2, 0, m))
    while len(blocks) < n:
        h = len(blocks) - m + 2
        blocks.append((h, 0, m))
    orders = list(range(m // 4, m)) + list(range(1, m // 4 + 1))
m = len(blocks)
ids = list(range(m))
rng.shuffle(ids)
if kind in ("beam", "tower"):
    ids = list(range(m))
place = {old: new for new, old in enumerate(ids)}
q = m if m > 100 else rng.randint(1, m + 2)
if orders is None:
    low = sorted(range(m), key=lambda i: blocks[i][0] + rng.random() * 3)
    orders = [place[low[rng.randrange(max(1, m // 3))] if rng.random() < 0.4 else rng.randrange(m)] + 1 for _ in range(q)]
orders = [min(b, m) for b in orders][:30000] or [1]
print(m, len(orders))
for old in ids:
    print(*blocks[old])
for b in orders:
    print(b)
