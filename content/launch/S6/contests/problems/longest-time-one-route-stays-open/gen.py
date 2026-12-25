import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]

def span():
    a, b = rng.randint(1, top), rng.randint(1, top)
    return (min(a, b), max(a, b))

def pair():
    u, v = rng.sample(range(1, n + 1), 2)
    return (u, v)

ways = []
if kind == "random":
    ways = [(*pair(), *span()) for _ in range(m)]
elif kind == "path" or kind == "chains":
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    for a, b in zip(order, order[1:]):
        if len(ways) < m:
            ways.append((a, b, rng.randint(1, top // 3 + 1), rng.randint(2 * top // 3 + 1, top)))
    while len(ways) < m:
        ways.append((*pair(), *span()))
elif kind == "relay":
    # two or more routes that take turns, so some route is open for long but no single one
    k = rng.randint(2, 4)
    mids = [2 + i for i in range(min(k, n - 2))]
    step = max(1, top // (len(mids) + 1))
    for i, x in enumerate(mids):
        low, high = i * step + 1, min(top, (i + 1) * step + rng.randint(0, 1))
        ways.append((1, x, low, high))
        ways.append((x, n, low, high))
    while len(ways) < m:
        a = rng.randint(1, top)
        ways.append((*pair(), a, min(top, a + rng.randint(0, 1))))
elif kind == "tempt":
    # long windows that do not fit together near shorter ones that do
    mid = top // 2
    ways = [(1, 2, 1, mid + 1), (2, n, mid, top)]
    for _ in range(m - 2):
        length = rng.randint(1, max(1, top // 3))
        a = rng.randint(1, max(1, top - length))
        ways.append((*pair(), a, min(top, a + length)))
elif kind == "ladder":
    # one long line; every extra corridor has its own opening time
    for i in range(1, n):
        ways.append((i, i + 1, i, top - i))
    while len(ways) < m:
        i = len(ways)
        u = rng.randint(1, n - 1)
        ways.append((u, u + 1, i, i + rng.randint(0, top - i) // 1000))
elif kind == "shut":
    # no corridor reaches the last spot at a useful time
    ways = [(1, 2, 1, top // 2), (2, n, top // 2 + 1, top)]
    while len(ways) < m:
        u, v = rng.sample(range(1, n), 2) if n > 3 else (1, 2)
        ways.append((u, v, *span()))
ways = ways[:m]
rng.shuffle(ways)
print(n, len(ways))
for w in ways:
    print(*w)
