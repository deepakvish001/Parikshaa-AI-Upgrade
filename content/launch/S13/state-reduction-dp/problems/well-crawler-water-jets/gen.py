import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, t, most, kind = A[1], A[2], A[3], A[4]
start = rng.randint(1, m)
rows = []
budget = 10**5


def some(count):
    count = min(count, m)
    if m < 4 * count + 10:
        return sorted(rng.sample(range(1, m + 1), count))
    got = set()
    while len(got) < count:
        got.add(rng.randint(1, m))
    return sorted(got)


hole = start
for i in range(1, t + 1):
    if kind == "calm":
        wet = some(rng.randint(0, most)) if rng.random() < 0.2 else []
    elif kind == "gap":
        # all levels but one or two; the dry place moves by 0, 1 or more
        hole = min(m, max(1, hole + rng.choice([0, 0, 1, -1, 1, -1, 2, -2, 3])))
        keep = {hole}
        if rng.random() < 0.3:
            keep.add(rng.randint(1, m))
        wet = [x for x in range(1, m + 1) if x not in keep]
    elif kind == "wall":
        size = rng.randint(1, min(m, most))
        a = rng.randint(1, m - size + 1)
        wet = list(range(a, a + size))
    elif kind == "walls":
        size = rng.randint(1, min(m, most))
        a = rng.randint(1, m - size + 1)
        wet = sorted(set(range(a, a + size)) | set(some(rng.randint(0, 3))))
    elif kind == "chase":
        # hits everything a free crawler could reach so far, sometimes all but one level
        a, b = max(1, start - i), min(m, start + i)
        if b - a + 1 > most:
            wet = some(rng.randint(0, 3))
        else:
            wet = list(range(a, b + 1))
            if rng.random() < 0.7:
                wet.pop(rng.randrange(len(wet)))
    elif kind == "comb":
        wet = [x for x in range(1 + (i + (i // 3)) % 2, m + 1, 2)][:most]
    elif kind == "edges":
        k = rng.randint(0, min(most, m) // 2)
        wet = sorted(set(range(1, k + 1)) | set(range(max(1, m - k + rng.randint(0, 1)), m + 1)))
        if len(wet) == m:
            wet.pop(rng.randrange(m))
    elif kind == "stop":
        wet = list(range(1, m + 1)) if i == t else some(rng.randint(0, min(most, m - 1)))
    elif kind == "one":
        wet = some(most) if i == t // 2 + 1 else []
    elif kind == "stairs":
        # a wall that grows by one level at each side each minute
        k = min(i, (most - 1) // 2)
        mid = (m + 1) // 2
        wet = list(range(max(1, mid - k), min(m, mid + k) + 1))
        if len(wet) == m:
            wet = wet[1:]
    else:
        wet = some(rng.randint(0, min(most, max(0, m - 1))))
    if len(wet) > budget:
        wet = []
    budget -= len(wet)
    rows.append(wet)
print(m, t, start)
for wet in rows:
    print(len(wet), *wet)
