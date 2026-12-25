import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
pairs = set()


def add(a, b):
    if a != b:
        pairs.add((min(a, b), max(a, b)))


if kind in ("tiny", "dense", "empty", "full", "starsmall", "two"):
    n = rng.randint(1, 9) if kind == "tiny" else rng.randint(3, 10)
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if (kind == "full" or (kind == "tiny" and rng.random() < 0.4)
                    or (kind == "dense" and rng.random() < 0.8)
                    or (kind == "starsmall" and a == 1)
                    or (kind == "two" and (a % 2) == (b % 2))):
                add(a, b)
elif kind == "random":
    n = 100000
    while len(pairs) < 60000:
        add(rng.randint(1, n), rng.randint(1, n))
elif kind == "clique":
    n = 100000
    for a in range(1, 347):
        for b in range(a + 1, 347):
            add(a, b)
elif kind == "star":
    n = 100000
    hub = rng.randint(1, n)
    for b in rng.sample(range(1, n + 1), 60001):
        if len(pairs) < 60000:
            add(hub, b)
elif kind == "hubs":
    n = 100000
    for b in range(3, 30003):
        add(1, b)
        add(2, b)
elif kind == "nobody":
    n = 100000
elif kind == "small":
    n = 60001
    for b in range(2, 60002):
        add(1, b)
order = sorted(pairs)
rng.shuffle(order)
print(n, len(order))
for a, b in order:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
