import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


# lines: routes side by side in each part; parts: parts with a single crossing between them; off: crossings on side
# roads; links: how the side roads go: lag (rarely ahead), fair (a little ahead), wild (anywhere), none
n, m, lines, parts, off, links = A[1:7]
free = n - 2 - (parts - 1) - off
cuts = sorted(rng.randint(0, free) for _ in range(parts - 1)) + [free]
used, last, before = 1, 0, 1
roads, spots = set(), []  # spots[k]: (route, place, crossing) in part k
for k in range(parts):
    size = cuts[k] - last
    last = cuts[k]
    here = [(0, 0, before)]
    marks = sorted(rng.randint(0, size) for _ in range(lines - 1)) if rng.random() < 0.3 else [size * i // lines for i in range(1, lines)]
    ends = []
    for r, (x, y) in enumerate(zip([0] + marks, marks + [size])):
        prev = before
        for i in range(x, y):
            used += 1
            roads.add((prev, used))
            here.append((r, i - x + 1, used))
            prev = used
        ends.append(prev)
    if k < parts - 1:
        used += 1
        nxt = used
    else:
        nxt = n
    for e in ends:
        roads.add((e, nxt))
    spots.append(here)
    before = nxt


def pick(k):
    # two crossings of part k for a side road
    r, i, a = rng.choice(spots[k])
    s, j, b = rng.choice(spots[k])
    if links != "wild":
        ahead = 1 if links == "lag" and rng.random() < 0.97 else 2 if links == "lag" else rng.randint(1, 3)
        near = [x for x in spots[k] if x[1] <= i + ahead] if len(spots[k]) < 60 else None
        if near:
            s, j, b = rng.choice(near)
        else:
            for _ in range(30):
                if j <= i + ahead and (links != "fair" or j >= i - 9):
                    break
                s, j, b = rng.choice(spots[k])
            else:
                return a, a
    return a, b


weights = [len(x) for x in spots]
for k in range(1, parts):
    weights[k] += weights[k - 1]
for x in range(used + 1, used + off + 1):
    k = rng.choices(range(parts), cum_weights=weights)[0]
    a, b = pick(k)
    roads.add((a, x))
    if a != b:
        roads.add((x, b))
turn = 0
while len(roads) < m and turn < 4 * m and links != "none":
    turn += 1
    a, b = pick(rng.choices(range(parts), cum_weights=weights)[0])
    if a != b:
        roads.add((a, b))
roads = sorted(roads)
rng.shuffle(roads)
name = [0, 1] + [x + 1 for x in perm(n - 2)] + [n]
print(n, len(roads))
for a, b in roads:
    print(name[a], name[b])
