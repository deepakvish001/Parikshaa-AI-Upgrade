import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind in ("small", "tight"):
    top = max(2, n + (1 if kind == "small" else 0))
    rows = [[rng.randint(1, top) for _ in range(4)] for _ in range(n)]
else:
    big = max(10**5 if n > 1000 else 4 * n, n)
    shelf = rng.sample(range(1, big + 1), n)
    line = rng.sample(range(1, big + 1), n)
    for i in range(n):
        good = [shelf[i], line[i]]
        if kind == "plant":
            other = [shelf[rng.randrange(n)], line[rng.randrange(n)]]
        elif kind == "hot":
            other = [shelf[0], rng.randint(1, big)]
        elif kind == "hotline":
            other = [rng.randint(1, big), line[0]]
        elif kind == "ring":
            other = [shelf[(i + 1) % n], line[(i + 1) % n]]
        elif kind == "lines":
            other = [rng.randint(1, big), line[(i + 1) % n]]
        else:
            other = [shelf[rng.randrange(min(n, 5))], line[rng.randrange(min(n, 5))]]
        pair = [good, other] if rng.random() < 0.5 else [other, good]
        rows.append(pair[0] + pair[1])
    if kind == "forced" and n >= 3:
        rows[0] = [shelf[0], line[0], shelf[0], line[0]]
        for i in range(1, n):
            a, b = [shelf[i - 1], line[i - 1]], [shelf[i], line[i]]
            rows[i] = a + b
    if kind == "broken" and n >= 3:
        rows[0] = [shelf[0], line[0], shelf[0], line[0]]
        for i in range(1, n):
            rows[i] = [shelf[i - 1], line[i - 1], shelf[i], line[i]]
        rows[n - 1] = [shelf[n - 1], line[0], shelf[0], line[n - 1]]
    rng.shuffle(rows)
print(n)
for row in rows:
    print(*row)
