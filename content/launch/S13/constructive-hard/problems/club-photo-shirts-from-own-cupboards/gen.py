import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, d, kind, sets = A[1], A[2], A[3], A[4]


def regular(n, d):
    # shifts on a circle, then random swaps that keep the outer ring
    n += d % 2 and n % 2
    links = {(i, (i + s) % n) for i in range(n) for s in range(1, d // 2 + 1)}
    if d % 2:
        links |= {(i, i + n // 2) for i in range(n // 2)}
    links = {(min(e), max(e)) for e in links}
    free = sorted(e for e in links if e[1] - e[0] not in (1, n - 1))
    for _ in range(4 * len(free)):
        i, j = rng.randrange(len(free)), rng.randrange(len(free))
        a, b = free[i]
        c, e = free[j] if rng.random() < 0.5 else free[j][::-1]
        one, two = (min(a, e), max(a, e)), (min(b, c), max(b, c))
        if len({a, b, c, e}) < 4 or one in links or two in links:
            continue
        links -= {free[i], free[j]}
        links |= {one, two}
        free[i], free[j] = one, two
    return n, links


if kind == "ring":
    links = {(i, (i + 1) % n) for i in range(n)}
elif kind == "full":
    links = {(i, j) for i in range(n) for j in range(i)}
elif kind == "regular":
    n, links = regular(n, d)
elif kind == "beads":
    # groups where all but the two ends are rivals, in a ring: the ends must match
    groups = max(2, n // (d + 1))
    n = groups * (d + 1)
    links = set()
    for g in range(groups):
        s = g * (d + 1)
        links |= {(s + i, s + j) for i in range(d + 1) for j in range(i) if (i, j) != (d, 0)}
        links.add((s + d, (s + d + 1) % n))
elif kind == "houses":
    # every member of a regular club becomes a group of d rivals
    base = n // d
    base, old = regular(max(d + 1, base - d % 2 * base % 2), d)
    n = base * d
    door = [0] * base
    links = {(v * d + i, v * d + j) for v in range(base) for i in range(d) for j in range(i)}
    for a, b in sorted(old):
        links.add((a * d + door[a], b * d + door[b]))
        door[a] += 1
        door[b] += 1
else:
    links = {(min(i, (i + 1) % n), max(i, (i + 1) % n)) for i in range(n)}
    have = [2] * n
    for _ in range(n * d):
        a, b = rng.randrange(n), rng.randrange(n)
        if a != b and max(have[a], have[b]) < d and (min(a, b), max(a, b)) not in links:
            links.add((min(a, b), max(a, b)))
            have[a] += 1
            have[b] += 1
name = perm(n)
links = [(name[a], name[b]) for a, b in sorted(links)]
rng.shuffle(links)
have = [0] * (n + 1)
for a, b in links:
    have[a] += 1
    have[b] += 1
top = max(have)
pool = rng.sample(range(1, 100001), top + 2)
if sets == "small":
    pool = list(range(1, top + 3))
own = [pool[:have[i]] for i in range(n + 1)]
if sets == "one":
    own[rng.randint(1, n)][0] = pool[-1]
elif sets == "spare":
    own[rng.randint(1, n)].append(pool[-1])
elif sets == "mixed":
    own = [rng.sample(pool, have[i]) for i in range(n + 1)]
elif sets == "close":
    own = [rng.sample(pool[:-1], have[i]) for i in range(n + 1)]
elif sets == "many":
    own = [rng.sample(pool, min(top + 2, have[i] + rng.randint(0, 2))) for i in range(n + 1)]
print(n, len(links))
for a, b in links:
    print(a, b)
for i in range(1, n + 1):
    rng.shuffle(own[i])
    print(len(own[i]), *own[i])
