import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, h, r, m, kind, titles = A[1], A[2], A[3], A[4], A[5], A[6]


def title():
    return rng.randint(1, titles)


hold, want, links = [], [], []
if kind in ("random", "nohold", "onetitle"):
    if kind == "onetitle":
        titles = 1
    hold = [(rng.randint(1, n), title()) for _ in range(h if kind != "nohold" else 0)]
    want = [(rng.randint(1, n), title()) for _ in range(r)]
    links = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind in ("hub", "hubrev", "waithub"):
    order = list(range(2, n + 1))
    rng.shuffle(order)
    for i in range(m):
        v = order[i % len(order)]
        links.append((1, v) if kind == "hubrev" else (v, 1))
    big = rng.sample(range(1, titles + 1), h)
    if kind == "waithub":
        want = [(1, big[i % h]) for i in range(r)]
        hold = [(order[rng.randrange(len(order) // 2, len(order))], big[i]) for i in range(h)]
    else:
        hold = [(1, t) for t in big]
        want = [(rng.randint(2, n), big[rng.randrange(h)] if i % 3 else title()) for i in range(r)]
elif kind == "chain":
    hold = [(n - (i % max(1, n // 4)), title()) for i in range(h)]
    want = [(1 + i % max(1, n // 4), title()) for i in range(r)]
    links = [(i % (n - 1) + 1, i % (n - 1) + 2) for i in range(m)]
    if kind == "chain" and len(want) > 1 and hold:
        want = [(b, hold[rng.randrange(len(hold))][1]) if i % 2 else (b, t) for i, (b, t) in enumerate(want)]
elif kind == "balanced":
    step = 1
    while step < n:
        for s in range(1, n + 1 - step, 2 * step):
            links.append((s + rng.randrange(step), s + step + rng.randrange(min(step, n - s - step + 1))))
        step *= 2
    links = links[:m]
    pool = rng.sample(range(1, 10**6 + 1), titles)
    hold = [(rng.randint(1, n), pool[rng.randrange(titles)]) for _ in range(h)]
    want = [(rng.randint(1, n), pool[rng.randrange(titles)]) for _ in range(r)]
elif kind == "last":
    half = n // 2
    links = [(i, i + 1) for i in range(1, half)] + [(i, i + 1) for i in range(half + 1, n)]
    links = links[: m - 1] + [(1, n)]
    pool = rng.sample(range(1, 10**6 + 1), titles)
    hold = [(rng.randint(half + 1, n), pool[i % titles]) for i in range(h)]
    want = [(rng.randint(1, half), pool[rng.randrange(titles)]) for _ in range(r)]
print(n, len(hold), len(want), len(links))
for x, y in hold + want + links:
    print(x, y)
