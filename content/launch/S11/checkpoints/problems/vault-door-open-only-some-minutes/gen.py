import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, extra, q, g = A[1], A[2], A[4], A[5]


def layered(n, extra, g, chain):
    n = max(2, n - n % g)
    if n < g:
        n = g
    order = list(range(n))
    E = [(order[i], order[(i + 1) % n]) for i in range(n)]
    for _ in range(extra):
        a = rng.randrange(n)
        step = g * rng.randrange(max(1, n // g)) + 1
        if chain:
            step = 1
        E.append((a, (a + step) % n))
    return n, E


if kind in ("layer", "deep"):
    n, E = layered(n, extra, g, kind == "deep")
elif kind == "flower":
    # loops through room 1 whose lengths are multiples of g
    E = []
    used = 1
    loops = 0
    while used < n or loops < 2:
        length = g * rng.randint(1, max(1, n // (2 * g)))
        length = max(2, length) if g == 1 else max(g, length)
        inner = list(range(used, used + length - 1))
        used += length - 1
        walk = [0] + inner + [0]
        E += list(zip(walk, walk[1:]))
        loops += 1
        if used + g > n:
            break
    n = used
elif kind == "far":
    # one long loop through room 1, and a short loop hanging far from it
    half = max(2, n // 2)
    big = half - half % (2 * g) or 2 * g
    E = [(i, (i + 1) % big) for i in range(big)]
    anchor = big // 2
    small = g
    if small == 1:
        E.append((anchor, anchor))
        n = big
    else:
        inner = list(range(big, big + small - 1))
        walk = [anchor] + inner + [anchor]
        E += list(zip(walk, walk[1:]))
        n = big + small - 1
else:
    n = max(2, n)
    order = list(range(1, n))
    rng.shuffle(order)
    order = [0] + order
    E = [(order[i], order[(i + 1) % n]) for i in range(n)]
    for _ in range(extra):
        E.append((rng.randrange(n), rng.randrange(n)))
while len(E) < n:
    E.append(E[rng.randrange(len(E))])
label = list(range(1, n))
rng.shuffle(label)
label = [0] + label
rng.shuffle(E)
print(n, len(E), q)
for u, v in E:
    print(label[u] + 1, label[v] + 1)
small = n <= 40
for _ in range(q):
    t = rng.choice((rng.randint(1, n), rng.randint(1, n), 1))
    if small:
        p = rng.choice((rng.randint(1, 12), g * rng.randint(1, 3), 2 * g, 7))
    else:
        p = rng.choice((rng.randint(1, 10**9), g * rng.randint(1, 10**9 // max(1, g)), g, 2 * g, 10**9, rng.randint(2, 50)))
    print(t, p, rng.randrange(p))
