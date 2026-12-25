import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


# kind: the shape; w: a width; total: teams in all; most: teams in a crew; rule: how r is chosen; pick: which stations
n, m, kind, w, total, most, rule, pick = A[1:9]
neck, base = [0, 0, 1], 1
for v in range(3, n + 1):  # neck[v]: the last station before v that all later stations depend on
    if v % (w + 1) == 0:
        base = v - 1
    neck.append(base)


def feeder(v):
    if kind == "line":
        return v - 1
    if kind == "near":
        return rng.randint(max(1, v - w), v - 1)
    if kind == "neck":
        return rng.randint(neck[v], v - 1)
    if kind == "neckline":  # a line with a small detour now and then
        return v - 1 if v % (w + 1) else max(1, v - 2)
    if kind == "flat":
        return rng.randint(1, min(w, v - 1))
    if kind == "twins":  # two lines side by side
        return max(1, v - 2)
    return rng.randint(1, v - 1)


tracks = {(feeder(v), v) for v in range(2, n + 1)}
turn = 0
while len(tracks) < m and turn < 10 * m:
    turn += 1
    v = rng.randint(2, n)
    tracks.add((rng.randint(max(1, v - w), v - 1) if kind in ("line", "twins") else feeder(v), v))
tracks = sorted(tracks)
rng.shuffle(tracks)
name = [0, 1] + [x + 1 for x in perm(n - 1)]
print(n, len(tracks))
for a, b in tracks:
    print(name[a], name[b])
crews = []
while total:
    k = min(total, n - 1, most if rule == "full" or rng.random() < 0.3 else rng.randint(1, most))
    total -= k
    if pick == "any":
        teams = rng.sample(range(2, n + 1), k)
    elif pick == "last":
        teams = list(range(n - k + 1, n + 1))
    else:
        lo = rng.randint(2, n - k + 1)
        hi = min(n, lo + 2 * k)
        teams = rng.sample(range(lo, hi + 1), k)
    rng.shuffle(teams)
    r = 1 if rule == "one" else k if rule == "all" else (k + 1) // 2 if rule in ("half", "full") else rng.randint(1, k)
    crews.append([k, r] + [name[x] for x in teams])
print(len(crews))
for c in crews:
    print(*c)
