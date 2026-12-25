# Args: seed t n k maxv [mode]. Prints one test with t days.
# n = 0 picks a random n in 1..8 for every day; k = 0 picks a random k in 1..n. Values are in 0..maxv.
# Modes: random (default),
#        touch (orders that start exactly when others end: an oven is free again at its end minute),
#        ties (many orders with the same start and different lengths, in a random register order),
#        busy (long orders and many ovens: the ovens are often full; scanning every oven is slow),
#        mixed (a bit of everything),
#        blocker (k long orders take every oven first, then many short orders inside them are all turned away:
#                 swapping a long order out for a short one, as in picking the most orders, is not allowed).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxv = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def rand(span):
    l = rng.randint(0, maxv - 1)
    return (l, rng.randint(l + 1, min(maxv, l + span)))


def day(n, k, kind):
    o = []
    if kind == "touch":
        pts = sorted(rng.sample(range(0, maxv + 1), min(maxv + 1, max(2, n // 2 + 2))))
        while len(o) < n:
            i = rng.randrange(len(pts) - 1)
            j = rng.randint(i + 1, min(len(pts) - 1, i + 2))
            o.append((pts[i], pts[j]))
    elif kind == "ties":
        starts = [rng.randint(0, maxv - 1) for _ in range(max(1, n // 4))]
        while len(o) < n:
            l = rng.choice(starts)
            o.append((l, rng.randint(l + 1, min(maxv, l + max(1, maxv // 4)))))
    elif kind == "blocker":
        o = [(i, maxv - rng.randint(0, 3)) for i in range(k)]
        while len(o) < n:
            l = rng.randint(k, maxv - 10)
            o.append((l, l + rng.randint(1, 3)))
    elif kind == "busy":
        for _ in range(n):
            l = rng.randint(0, maxv // 2)
            o.append((l, rng.randint(l + max(1, maxv // 4), maxv) if l + max(1, maxv // 4) <= maxv else maxv))
    else:
        span = rng.choice([1, 5, max(1, maxv // 20), max(1, maxv // 3), maxv])
        o = [rand(span) for _ in range(n)]
    rng.shuffle(o)
    return o[:n]


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    k = k0 if 0 < k0 <= n else rng.randint(1, n)
    kind = mode if mode != "mixed" else rng.choice(["random", "touch", "ties", "busy"])
    o = day(n, k, kind)
    lines.append(f"{len(o)} {k}")
    for l, r in o:
        lines.append(f"{l} {r}")
print("\n".join(lines))
