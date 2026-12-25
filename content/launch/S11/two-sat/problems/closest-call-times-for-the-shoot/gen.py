import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
top = 10**9
secret = [rng.randrange(2) for _ in range(n)]
bans = []


def add_random(limit, people):
    while people > 1 and len(bans) < limit:
        a, b = rng.sample(range(people), 2)
        p, q = rng.randrange(2), rng.randrange(2)
        if secret[a] == p and secret[b] == q:
            continue
        bans.append((a, p, b, q))


if kind == "small":
    times = [(rng.randrange(8), rng.randrange(8)) for _ in range(n)]
    while n > 1 and len(bans) < m:
        a, b = rng.sample(range(n), 2)
        bans.append((a, rng.randrange(2), b, rng.randrange(2)))
elif kind == "planted":
    times = [(rng.randrange(40), rng.randrange(40)) for _ in range(n)]
    add_random(m, n)
elif kind == "ties":
    times = [(rng.choice((0, top)), rng.choice((0, top))) for _ in range(n)]
    add_random(m, n)
elif kind == "far":
    times = [(rng.randrange(top + 1), rng.randrange(top + 1)) for _ in range(n)]
    add_random(m, n)
else:
    step = top // (2 * n)
    times = [((i + 1) * step, (n + i + 1) * step) for i in range(n)]
    if kind == "unsat" and n > 1:
        for p in range(2):
            for q in range(2):
                bans.append((n - 2, p, n - 1, q))
        add_random(m, n - 2)
    elif kind == "late" and n > 3:
        secret[0], secret[n - 1] = 1, 0
        bans += [(0, 0, 1, 0), (0, 0, 1, 1), (n - 1, 1, n - 2, 0), (n - 1, 1, n - 2, 1)]
        add_random(m, n)
    else:
        add_random(m, n)
rng.shuffle(bans)
bans = bans[:m]
print(n, len(bans))
for x, y in times:
    print(x, y)
for a, p, b, q in bans:
    print(a + 1, p + 1, b + 1, q + 1)
