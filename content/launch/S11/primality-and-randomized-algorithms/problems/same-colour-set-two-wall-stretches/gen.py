import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
queries = []
def any_stretch():
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    return min(l, r), max(l, r)
if kind in ("tiny", "few", "many"):
    top = {"tiny": 3, "few": 8, "many": 100000}[kind]
    colour = arr(n, 1, top)
    for _ in range(q):
        a = any_stretch()
        roll = rng.random()
        if roll < 0.2:
            b = a
        elif roll < 0.6:
            b = (max(1, min(n, a[0] + rng.randint(-2, 2))), a[1])
            b = (b[0], max(b[0], min(n, b[1] + rng.randint(-2, 2))))
        else:
            b = any_stretch()
        queries.append((a[0], a[1], b[0], b[1]))
else:
    if kind == "traps":
        groups = [([1, 6], [2, 5]), ([3, 12], [5, 10]), ([1, 2, 3], [4, 8, 12]), ([7, 7, 9], [7, 9, 9])]
    else:
        top = rng.choice([40, 5000])
        groups = []
        for _ in range(12):
            left = arr(rng.randint(2, 6), 1, top)
            right = left + [rng.choice(left) for _ in range(rng.randint(0, 3))]
            rng.shuffle(right)
            if rng.random() < 0.3:
                right[rng.randrange(len(right))] = rng.randint(1, top)
            groups.append((left, right))
    colour, spans = [], []
    while True:
        x, y = rng.choice(groups)
        if len(colour) + len(x) + len(y) > n:
            break
        a = (len(colour) + 1, len(colour) + len(x))
        colour += x
        b = (len(colour) + 1, len(colour) + len(y))
        colour += y
        spans.append((a, b))
    colour += arr(n - len(colour), 1, 9)
    for _ in range(q):
        if spans and rng.random() < 0.8:
            a, b = rng.choice(spans)
        else:
            a, b = any_stretch(), any_stretch()
        queries.append((a[0], a[1], b[0], b[1]))
if kind == "many" or (kind in ("tiny", "few") and n > 1000):
    queries = [(rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n), rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)) if rng.random() < 0.8 else row for row in queries]
    queries = [(a, max(a, b), c, max(c, d)) for a, b, c, d in queries]
print(n, len(queries))
print(*colour)
for row in queries:
    print(*row)
