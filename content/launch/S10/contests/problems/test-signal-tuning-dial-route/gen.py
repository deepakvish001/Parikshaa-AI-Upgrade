import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
D, a, b = 10**6, rng.randint(1, 1000), rng.randint(1, 1000)
s = rng.randint(1, D)
T = 10**6
links = []


def link(u, v, t, c):
    links.append((u, v, t, c))


if kind in ("small", "tiny_dial", "line_dial", "oneway_cheap"):
    D = {"small": 10, "tiny_dial": 3, "line_dial": 1000, "oneway_cheap": 12}[kind]
    a, b = rng.randint(1, 5), rng.randint(1, 5)
    if kind == "oneway_cheap":
        a, b = rng.choice([(1, 1000), (1000, 1)])
    s = rng.randint(1, D)
    for i in range(m):
        u = rng.randint(1, n)
        v = rng.randint(1, n - 1)
        v += v >= u
        if i < n - 1 and rng.random() < 0.9:
            u, v = i + 2, rng.randint(1, i + 1)
        c = rng.randint(1, D) if kind != "line_dial" else rng.choice([1, 2, 3, D - 2, D - 1, D])
        link(u, v, rng.randint(1, 8), c)
elif kind == "random":
    for u, v in [(i, rng.randint(1, i - 1)) for i in range(2, n + 1)]:
        link(u, v, rng.randint(1, T), rng.randint(1, D))
    while len(links) < m:
        u, v = rng.sample(range(1, n + 1), 2)
        link(u, v, rng.randint(1, T), rng.randint(1, D))
elif kind == "hubs":
    for i in range(m):
        hub = rng.randint(2, 4)
        v = rng.randint(5, n - 1)
        link(hub, v, rng.randint(1, 5), rng.randint(1, D))
    links[0] = (1, 2, 1, s)
    links[1] = (2, 3, 1, rng.randint(1, D))
    links[2] = (3, 4, 1, rng.randint(1, D))
    links[3] = (4, n, T, rng.randint(1, D))
elif kind == "star":
    a, b = 1000, 1000
    link(1, 2, 1, 1)
    for i in range(3, m + 1):
        link(2, 3 + (i - 3) % (n - 3), 1, (i * 37) % D + 1)
    link(2, n, T, D // 2)
    s = 1
elif kind == "longway":
    # a long line whose channels jump half the dial each time
    a, b = 1000, 1000
    s = 1
    for i in range(1, n):
        link(i, i + 1, T, D // 2 if i % 2 else 1)
elif kind == "detour":
    # the first link into a tower has the wrong channel; a slower one has the right channel
    a, b = 1000, 999
    s = 1
    u = 1
    while u + 2 <= n:
        link(u, u + 2, 5, D // 2 + rng.randint(0, 5))
        link(u, u + 1, 500, 1)
        link(u + 1, u + 2, 500, 1)
        u += 2
    link(u, n, 1, 1) if u != n else None
elif kind == "cut":
    for i in range(m):
        u, v = rng.sample(range(1, n), 2)
        link(u, v, rng.randint(1, T), rng.randint(1, D))
print(n, len(links), D, a, b, s)
order = list(range(len(links)))
rng.shuffle(order)
for i in order:
    u, v, t, c = links[i]
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, t, c)
