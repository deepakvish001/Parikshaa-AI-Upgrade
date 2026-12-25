import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
blocks = []
now = 0
if kind == "small":
    t = arr(n, 1, 9)
    for _ in range(m):
        s = now + rng.randint(0 if now == 0 else 1, 14)
        e = s + rng.randint(1, 4)
        blocks.append((s, e))
        now = e
elif kind == "tight":
    # gaps that pairs or triples of pallets fill exactly
    t = arr(n, 2, 12)
    pool = t[:]
    rng.shuffle(pool)
    while pool and len(blocks) < m:
        take = min(len(pool), rng.randint(1, 3))
        s = now + sum(pool[:take]) + rng.choice([0, 0, 0, 1])
        del pool[:take]
        e = s + rng.randint(1, 3)
        blocks.append((s, e))
        now = e
elif kind == "equal":
    x = rng.randint(2, 6)
    t = [x] * n
    for _ in range(m):
        s = now + rng.randint(1, 2 * x + 1)
        blocks.append((s, s + 1))
        now = s + 1
elif kind == "short":
    # many gaps too small for anything
    t = arr(n, 10**5, 4 * 10**5)
    for i in range(m):
        s = now + (rng.randint(1, 99999) if i < m - 3 else rng.randint(400000, 900000))
        e = s + rng.randint(1, 500)
        blocks.append((s, e))
        now = e
elif kind == "huge":
    t = arr(n, 9 * 10**7, 10**8)
    for i in range(m):
        s = now + rng.randint(10**5, 10**6)
        e = s + rng.randint(1, 10**4)
        blocks.append((s, e))
        now = e
    blocks[-1] = (blocks[-1][0], 10**9)
else:  # wide
    t = arr(n, 1000, 100000)
    for _ in range(m):
        s = now + rng.randint(1, 250000)
        e = s + rng.randint(1, 1000)
        blocks.append((s, e))
        now = e
print(n, len(blocks))
print(*t)
for s, e in blocks:
    print(s, e)
