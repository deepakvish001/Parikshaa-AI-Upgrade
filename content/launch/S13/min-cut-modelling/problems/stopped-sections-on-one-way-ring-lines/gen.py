import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, total, k, topw, q, kind = A[1:7]
names = perm(n)
lines = []
used = 0


def ring(stops, w=None):
    global used
    if used + len(stops) > total:
        return False
    if rng.randint(0, 1):
        stops = stops[::-1]
    lines.append((rng.randint(max(1, topw // 4), topw) if w is None else max(1, w), [names[x] for x in stops]))
    used += len(stops)
    return True


def walk_of(pool, length):
    # a ring that may visit a stop again
    out = [rng.choice(pool)]
    while len(out) < length:
        x = rng.choice(pool)
        if x != out[-1] and (len(out) < length - 1 or x != out[0]):
            out.append(x)
    return out


k = min(k, n)
if kind == "random":
    while ring(rng.sample(range(n), rng.randint(2, k))):
        pass
elif kind == "again":
    while ring(walk_of(range(n), rng.randint(4, max(4, 2 * k))) if n > 2 else [0, 1]):
        pass
elif kind == "near":
    while True:
        a, wide = rng.randrange(n), min(n, 2 * k)
        if not ring([(a + d) % n for d in rng.sample(range(wide), k)]):
            break
elif kind == "same":
    while ring(rng.sample(range(n), k), topw):
        pass
elif kind == "groups":
    # heavy groups, joined by a few cheap rings
    g = max(2, round(n ** 0.5))
    pools = [list(range(i, n, g)) for i in range(g)]
    for i in range(g):
        ring([pools[i][0], pools[(i + 1) % g][-1]] if g > 2 or i else [0, 1], topw // 8 + rng.randint(0, 2))
    while True:
        p = rng.choice(pools)
        if len(p) < 2 or rng.randint(0, 12) == 0:
            ok = ring(rng.sample(range(n), 2), topw // 9)
        else:
            ok = ring(rng.sample(p, min(len(p), rng.randint(2, k))))
        if not ok:
            break
elif kind == "chain":
    # neighbours joined by rings of two, some links are cheap
    for i in range(n - 1):
        ring([i, i + 1], rng.randint(1, topw))
    while True:
        i = rng.randrange(n - 1)
        if not ring([i, i + 1] if rng.randint(0, 5) or i + 2 >= n else [i, i + 1, i + 2], rng.randint(1, topw)):
            break
elif kind == "split":
    half = max(2, n // 2)
    while True:
        pool = range(half) if rng.randint(0, 1) or n - half < 2 else range(half, n)
        if not ring(rng.sample(pool, min(len(pool), rng.randint(2, k)))):
            break
elif kind == "grid":
    w = max(2, int(n ** 0.5))
    while True:
        a, b = rng.randrange(max(1, n // w - 1)), rng.randrange(w - 1)
        x = a * w + b
        if not ring([x, x + 1, x + w + 1, x + w] if x + w + 1 < n else [x, x + 1]):
            break
elif kind == "long":
    # rings that visit every stop
    while ring(rng.sample(range(n), n)):
        pass
elif kind == "hub":
    while ring([0] + rng.sample(range(1, n), rng.randint(1, max(1, k - 1)))):
        pass
rng.shuffle(lines)
leave = [0] * (n + 1)
for w, stops in lines:
    for x in stops:
        leave[x] += w
print(n, len(lines), q)
for w, stops in lines:
    print(w, len(stops), *stops)
budgets = []
for i in range(q):
    x = rng.choice(leave[1:]) if rng.randint(0, 1) else rng.randint(0, max(leave))
    budgets.append(max(0, x + rng.randint(-1, 1)))
print(*budgets)
