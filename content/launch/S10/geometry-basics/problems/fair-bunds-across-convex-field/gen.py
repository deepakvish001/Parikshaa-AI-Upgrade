import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
def field(n, limit, reach):
    k = (n + 1) // 2
    seen = set()
    while len(seen) < k:
        a, b = rng.randint(-reach, reach), rng.randint(0, reach)
        if (b > 0 or a > 0) and math.gcd(a, b) == 1:
            seen.add((a, b))
    half = sorted(seen, key=lambda v: math.atan2(v[1], v[0]))
    edges = half + [(-a, -b) for a, b in half]
    if n % 2:
        edges = [(edges[0][0] + edges[1][0], edges[0][1] + edges[1][1])] + edges[2:]
    pts, x, y = [], 0, 0
    for a, b in edges:
        pts.append((x, y))
        x, y = x + a, y + b
    lx = (min(p[0] for p in pts) + max(p[0] for p in pts)) // 2
    ly = (min(p[1] for p in pts) + max(p[1] for p in pts)) // 2
    pts = [(p[0] - lx, p[1] - ly) for p in pts]
    biggest = max(max(abs(p[0]), abs(p[1])) for p in pts)
    f = max(1, limit // biggest)
    return [(p[0] * f, p[1] * f) for p in pts]
def part2(p):
    total = 0
    for i in range(len(p)):
        total += p[i - 1][0] * p[i][1] - p[i - 1][1] * p[i][0]
    return total
size, rule = kind.split("-")
limit = {"tiny": 1, "mid": 1000, "huge": 999999999}[size]
reach = 4 if n <= 30 else (30 if n <= 500 else 160)
p = field(n, limit, reach)
whole = part2(p)
i = rng.randrange(0, max(1, len(p) - 2))
j = rng.randrange(min(len(p) - 1, i + 2), len(p))
some = part2(p[i:j + 1])
some = min(some, whole - some)
if rule == "half":
    m = whole // 2
elif rule == "over":
    m = whole // 2 + 1
elif rule == "edge":
    m = some
elif rule == "past":
    m = some + 1
elif rule == "low":
    m = 1
elif rule == "quarter":
    m = whole // 4
else:
    m = 8 * 10**18
m = max(1, min(m, 8 * 10**18))
s = rng.randrange(len(p))
p = p[s:] + p[:s]
if rng.random() < 0.5:
    p.reverse()
print(len(p), m)
for x, y in p:
    print(x, y)
