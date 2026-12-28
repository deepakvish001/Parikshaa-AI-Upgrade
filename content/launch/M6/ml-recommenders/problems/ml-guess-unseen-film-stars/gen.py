import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
import random

seed, members, films, n, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
code = 1000 + seed
draw = lambda *what: random.Random("chitra-sabha:%s:%s" % (code, ":".join(map(str, what)))).gauss(0, 1)
base = 3.1 + 0.15 * draw("base")
bm = [0.65 * draw("m", u) for u in range(members)]
bf = [0.75 * draw("f", f) for f in range(films)]


def star(u, f):
    return min(5.0, max(1.0, round((base + bm[u] + bf[f] + 0.3 * draw("c", u, f)) * 2) / 2))


ghost_m = {u for u in range(members) if kind == "ghosts" and u % 7 == 3}
ghost_f = {f for f in range(films) if kind == "ghosts" and f % 6 == 1}
pairs = {}
tries = 0
while len(pairs) < n and tries < 40 * n + 1000:
    tries += 1
    u = rng.randrange(members)
    f = int(films * rng.random() ** 2.5) if kind == "popular" else rng.randrange(films)
    if (u, f) in pairs or u in ghost_m or f in ghost_f:
        continue
    if kind == "cross" and rng.random() > 1 / (1 + math.exp(14 * bm[u] * bf[f])):
        continue
    pairs[(u, f)] = star(u, f)
asks = {}
tries = 0
while len(asks) < q and tries < 100 * q + 1000:
    tries += 1
    p = (rng.randrange(members), rng.randrange(films))
    if p not in pairs and p not in asks:
        asks[p] = star(*p)
cards = [(u, f, s) for (u, f), s in pairs.items()]
mean = sum(c[2] for c in cards) / len(cards)


def rmse(guess):
    return math.sqrt(sum((min(5, max(1, guess(u, f))) - s) ** 2 for (u, f), s in asks.items()) / len(asks))


def averages(place, size, other, away, damp):
    top, count = [0.0] * size, [damp] * size
    for c in cards:
        top[c[place]] += c[2] - mean - away[c[other]]
        count[c[place]] += 1
    return [a / b if b else 0.0 for a, b in zip(top, count)]


hm, hf = [0.0] * members, [0.0] * films
raw_m, raw_f = averages(0, members, 1, hf, 0), averages(1, films, 0, hm, 0)
for _ in range(12 if n > 5000 else 80):
    hf = averages(1, films, 0, hm, 0.5)
    hm = averages(0, members, 1, hf, 0.5)
good = rmse(lambda u, f: mean + hm[u] + hf[f])
rivals = [rmse(lambda u, f: mean), rmse(lambda u, f: mean + raw_f[f])]
if kind == "cross":
    rivals.append(rmse(lambda u, f: mean + raw_m[u] + raw_f[f]))
gap = min(rivals) - good
bar = good + max(0.06, 0.45 * gap)
print("%d %d %d %d %d %.3f" % (code, members, films, len(cards), len(asks), min(5.0, bar)))
for c in cards:
    print("%d %d %g" % c)
for p in asks:
    print("%d %d" % p)
sys.stderr.write("good %.3f rivals %s bar %.3f\n" % (good, ["%.3f" % r for r in rivals], bar))
