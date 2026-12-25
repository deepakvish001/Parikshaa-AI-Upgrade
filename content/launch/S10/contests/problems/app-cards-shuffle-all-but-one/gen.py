import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
LIM = 10**18
PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]

def build(lengths):
    label = perm(sum(lengths))
    p = [0] * len(label)
    cycles = []
    at = 0
    for size in lengths:
        c = label[at:at + size]
        at += size
        cycles.append(c)
        for i in range(size):
            p[c[i] - 1] = c[(i + 1) % size]
    return p, cycles

def split(total, hi):
    out = []
    while total:
        s = min(total, rng.randint(1, hi))
        out.append(s)
        total -= s
    return out

cards = []
if kind in ("small", "early", "clash"):
    p, cycles = build(split(n, 5))
    where = {v: c for c in cycles for v in c}
    k = rng.randint(1, min(n, 6))
    night = rng.randint(0, 30)
    T = rng.choice([rng.randint(0, 40), 100, LIM, night, max(0, night - 1)])
    for j, s in enumerate(rng.sample(range(1, n + 1), k)):
        c = where[s]
        w = c[(c.index(s) + night) % len(c)]
        if (kind == "early" and j == 0) or (kind == "clash" and j < 2) or (kind == "small" and rng.random() < 0.3):
            w = rng.randint(1, n)
        cards.append((s, w))
elif kind in ("primes", "firstbad", "lastbad", "twobad", "short", "exact", "over"):
    count = A[3]
    lengths = PRIMES[:count]
    p, cycles = build(lengths + [1] * (n - sum(lengths)))
    period = 1
    for x in lengths:
        period *= x
    night = rng.randrange(min(period, LIM) // 2, min(period, LIM))
    T = {"short": night - 1, "exact": night, "over": LIM}.get(kind, min(LIM, night + 5))
    for c in cycles[:count]:
        cards.append((c[0], c[night % len(c)]))
    rng.shuffle(cards)
    bad = {"firstbad": [0], "lastbad": [len(cards) - 1], "twobad": [0, len(cards) - 1]}.get(kind, [])
    where = {c[0]: c for c in cycles[:count]}
    for b in bad:
        s, w = cards[b]
        c = where[s]
        cards[b] = (s, c[(c.index(w) + 1) % len(c)])
elif kind in ("many", "manybad", "manylast"):
    lengths = PRIMES[1:14]
    base = 0
    for x in lengths:
        base += x
    p, cycles = build(lengths * (n // base) + [1] * (n % base))
    period = 1
    for x in lengths:
        period *= x
    night = rng.randrange(period // 2, period)
    T = LIM
    pool = [(s, c, i) for c in cycles if len(c) > 1 for i, s in enumerate(c)]
    rng.shuffle(pool)
    for s, c, i in pool[:20000]:
        cards.append((s, c[(i + night) % len(c)]))
    if kind != "many":
        b = rng.randrange(len(cards)) if kind == "manybad" else len(cards) - 1
        s, w = cards[b]
        cards[b] = (s, s if s != w else p[s - 1])
elif kind == "long":
    p, cycles = build([n // 2 + 1, n - n // 2 - 1])
    a, b = cycles
    night = rng.randrange(10**8, len(a) * len(b))
    T = LIM
    cards = [(a[0], a[night % len(a)]), (b[0], b[night % len(b)]), (a[1], a[(1 + night) % len(a)])]
elif kind == "apart":
    p, cycles = build([2] * (n // 2))
    T = LIM
    cards = [(cycles[i][0], cycles[i + 1][0]) for i in range(0, min(len(cycles) - 1, 20000), 2)]
else:
    p, cycles = build([n])
    c = cycles[0]
    T = LIM
    cards = [(c[i], c[(i + n - 1) % n]) for i in range(min(n, 20000))]
print(n, len(cards), T)
print(*p)
for s, w in cards:
    print(s, w)
