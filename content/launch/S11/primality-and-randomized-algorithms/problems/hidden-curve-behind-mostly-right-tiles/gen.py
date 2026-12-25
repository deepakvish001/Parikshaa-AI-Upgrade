import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

P = 1000000007
n, kind = A[1], A[2]
good = n // 2 + 2
if kind == "extra":
    good = rng.randint(good, n)
top = 40 if kind == "tiny" else P - 1
a, b, c = rng.randrange(P), rng.randrange(P), rng.randrange(P)
if kind == "tiny":
    a, b, c = rng.randrange(3), rng.randrange(3), rng.randrange(3)
if kind == "line":
    a = 0
xs = rng.sample(range(0, max(top, n + 5) + 1), n)
if kind == "far":
    xs = rng.sample(range(P - 2 * n, P), n)


def value(rule, x):
    return (rule[0] * x * x + rule[1] * x + rule[2]) % P


other = (rng.randrange(P), rng.randrange(P), rng.randrange(P))
points = []
for i, x in enumerate(xs):
    if i < good:
        y = value((a, b, c), x)
    elif kind in ("decoy", "front", "alternate", "far", "extra"):
        y = value(other, x)
    elif kind == "near":
        y = (value((a, b, c), x) + 1) % P
    else:
        y = rng.randrange(P)
        if y == value((a, b, c), x):
            y = (y + 1) % P
    points.append((x, y))
if kind == "front":
    points = points[::-1]
elif kind in ("alternate", "near"):
    right, wrong = points[:good], points[good:]
    points = []
    while right or wrong:
        points += right[:2]
        right = right[2:]
        points += wrong[:2]
        wrong = wrong[2:]
else:
    rng.shuffle(points)
if kind == "smallbad":
    order = sorted(x for x, _ in points)
    bad = [(x, y) for x, y in points if y != value((a, b, c), x)]
    right = [(x, y) for x, y in points if y == value((a, b, c), x)]
    moved = [(order[i], value(other, order[i])) for i in range(len(bad))]
    moved += [(order[len(bad) + i], value((a, b, c), order[len(bad) + i])) for i in range(len(right))]
    points = moved
    rng.shuffle(points)
print(n)
for x, y in points:
    print(x, y)
