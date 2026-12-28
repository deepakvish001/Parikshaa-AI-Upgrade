import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, people, kind = A
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "night", "packed")
    m = n if big else rng.randint(1, n)
    day = 100000 if kind in ("full", "night") else m if kind == "packed" else rng.randint(m, rng.choice([m + 2, m + 20, 1440]))
    times = rng.sample(range(day), m)
    later, earlier = rng.randint(1, 9), rng.randint(1, 9)
    if kind == "tilt":
        later, earlier = rng.choice([(1, 30), (30, 1), (1, 3), (5, 2)])
    if kind == "even":
        later = earlier
    if big:
        later, earlier = rng.randint(1, 1000), rng.randint(1, 1000)
    old, new = [0] * m, [0] * m
    if big:
        half = day // 2
        for i in range(m):
            old[i] = rng.randint(0, 400) + (300 if kind == "night" and times[i] > half else 0)
            new[i] = rng.randint(0, 400) + (300 if kind == "night" and times[i] <= half else 0)
        gap = sum(old) - sum(new)
        while gap:
            i = rng.randrange(m)
            row = new if gap > 0 else old
            add = min(abs(gap), 1000 - row[i], 50)
            row[i] += add
            gap += -add if gap > 0 else add
    else:
        for _ in range(rng.randint(1, people)):
            old[rng.randrange(m)] += 1
            new[rng.randrange(m)] += 1
    out += ["%d %d %d %d" % (m, day, later, earlier)] + [" ".join(map(str, r)) for r in (times, old, new)]
print("\n".join(out))
