import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, r = A[1], A[2]
m = rng.randint(5, 8)
slips = []
if kind in ("ring", "ringburn"):
    size = rng.randint(3, 4)
    p = rng.sample(range(m), m)
    slips = [[p[i], p[(i + 1) % size]] for i in range(size)]
    rng.shuffle(slips)
    slips.append([p[size], p[rng.randrange(size)]] if m == size + 1 else [p[size], p[size + 1]])
elif kind == "three":
    a, b, c, d = sorted(rng.sample(range(m), 4))
    slips = [[c, d, a], [a, b, c]]
    rng.shuffle(slips)
    for _ in range(rng.randint(0, 2)):
        slips.append(sorted(rng.sample(range(m), 2)))
elif kind == "sorted":
    for _ in range(rng.randint(2, 6)):
        slips.append(sorted(rng.sample(range(m), rng.randint(2, 3))))
elif kind == "clash":
    hub = rng.randrange(m)
    for _ in range(rng.randint(2, 6)):
        rest = rng.sample([v for v in range(m) if v != hub], rng.randint(1, 2))
        slips.append([hub] + rest)
elif kind == "apart":
    m = 8
    p = rng.sample(range(m), m)
    slips = [p[0:3], p[3:6], p[6:8]]
elif kind == "one":
    slips = [rng.sample(range(m), rng.randint(2, 3))]
else:
    for _ in range(rng.randint(2, 6)):
        slips.append(rng.sample(range(m), rng.randint(2, 3)))
print(m, len(slips), r)
for s in slips:
    burns = 1 if (kind == "ringburn" or rng.randint(1, 5) == 1) else 0
    if kind in ("sorted", "three") and rng.randint(1, 2) == 1:
        burns = 0
    print(len(s), *s, rng.randint(1, 100), burns)
