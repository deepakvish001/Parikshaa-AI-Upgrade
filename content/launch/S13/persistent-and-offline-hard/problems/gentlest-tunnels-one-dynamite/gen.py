import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind, W = A[1:6]
tunnels = []


def hop(span):
    u = rng.randint(1, n - 1)
    return u, min(n, u + rng.randint(1, span))


if kind == "line":
    # one long way down, and short cuts over one or two caves
    tunnels = [(i, i + 1, rng.randint(1, W)) for i in range(1, n)][:m]
    while len(tunnels) < m:
        u, v = hop(2)
        tunnels.append((u, v, rng.randint(max(1, W // 2), W)))
elif kind == "twins":
    # two tunnels from each cave to the next, nearly equal
    for i in range(1, n):
        w = rng.randint(1, W)
        tunnels += [(i, i + 1, w), (i, i + 1, max(1, w - rng.randint(0, 1)))]
    while len(tunnels) < m:
        u, v = hop(1)
        tunnels.append((u, v, rng.randint(1, W)))
    tunnels = tunnels[:m]
elif kind == "split":
    # two long ways with the same hard tunnels; they differ in the softest one
    half = (n - 2) // 2
    hard = [rng.randint(2, W) for _ in range(half)]
    other = hard[:]
    rng.shuffle(other)
    hard[-1] = 2
    other[rng.randrange(half)] = 1
    a = [1] + list(range(2, half + 1)) + [n - 1]
    b = [1] + list(range(half + 1, 2 * half)) + [n - 1]
    tunnels = [(a[i], a[i + 1], hard[i]) for i in range(half)] + [(b[i], b[i + 1], other[i]) for i in range(half)]
    tunnels.append((n - 1, n, 1))
    while len(tunnels) < m:
        u = rng.randint(1, n - 1)
        tunnels.append((u, rng.randint(u + 1, n), W))
    tunnels = tunnels[:m]
elif kind == "same":
    # all tunnels are equally hard: the shorter list is better
    tunnels = [(i, i + 1, W) for i in range(1, n)][:m]
    while len(tunnels) < m:
        u, v = hop(3)
        tunnels.append((u, v, W))
elif kind == "bomb":
    # one very hard short cut against a way of middle tunnels
    while len(tunnels) < m:
        u, v = hop(3)
        tunnels.append((u, v, W if v - u == 3 else rng.randint(1, max(1, W // 2))))
elif kind == "gaps":
    # some caves are never reached
    while len(tunnels) < m:
        u, v = hop(5)
        if v % 4 != 3:
            tunnels.append((u, v, rng.randint(1, W)))
elif kind == "fan":
    # one long way down to the middle, and from its end many caves with long lists at once
    half = n // 2
    tunnels = [(i, i + 1, rng.randint(1, W)) for i in range(1, half)]
    while len(tunnels) < m:
        tunnels.append((rng.randint(max(1, half - 3), half), half + 1 + len(tunnels) % (n - half), rng.randint(1, W)))
elif kind == "few":
    tunnels = [(i, i + 1, rng.randint(1, 3)) for i in range(1, n)][:m]
    while len(tunnels) < m:
        u, v = hop(4)
        tunnels.append((u, v, rng.randint(1, 3)))
else:
    while len(tunnels) < m:
        u = rng.randint(1, n - 1)
        tunnels.append((u, rng.randint(u + 1, n), rng.randint(1, W)))
rng.shuffle(tunnels)
print(n, m, q)
for t in tunnels:
    print(*t)
for j in range(q):
    c = rng.randint(1, n) if rng.random() < 0.7 else rng.randint(max(1, n - 3), n)
    k = rng.randint(1, max(1, min(n, 5))) if rng.random() < 0.4 else rng.randint(1, max(1, c // 2)) if rng.random() < 0.8 else rng.randint(1, n)
    print(c, k)
