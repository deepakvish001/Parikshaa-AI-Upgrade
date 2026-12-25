import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top, dear = A[1], A[2], A[3], A[4]
if kind in ("ring", "oneway", "pairs", "order"):
    size = n
elif kind == "tail":
    size = 3
else:
    size = rng.randint(3, n)
name = list(range(1, n + 1))
if kind != "order":
    rng.shuffle(name)
links = [(i, (i + 1) % size) for i in range(size)]
for v in range(size, n):
    links.append((v - 1 if kind == "tail" else rng.randrange(v), v))
have = [rng.randint(0, top) for _ in range(n)]
want = have[:]
if kind == "oneway":
    # half of the ring gives everything to the other half
    have = [top if i < n // 2 else 0 for i in range(n)]
    want = [0 if i < n // 2 else top for i in range(n)]
    if n % 2:
        want[-1] = 0
elif kind == "pairs":
    # few different ring flows, so equal ones are common
    want = [0] * n
    flow = [rng.randint(0, 2) for _ in range(n)]
    for i in range(n):
        d = flow[i] - flow[i - 1]
        have[i] = max(d, 0) + rng.randint(0, 1)
        want[i] = have[i] - d
elif kind == "order":
    # every set starts at the last club and hops down the numbers
    have = [0] * n
    want = [0] * n
    have[-1] = min(10**6, n * top)
    for _ in range(have[-1]):
        want[rng.randrange(n)] += 1
elif kind != "same":
    rng.shuffle(want)
fees = [rng.randint(1, dear) for _ in links]
if kind == "order":
    fees[-1] = 10**6
road = [(name[u], name[v], c) for (u, v), c in zip(links, fees)]
road = [(v, u, c) if rng.random() < 0.5 else (u, v, c) for u, v, c in road]
rng.shuffle(road)
a = [0] * n
b = [0] * n
for i in range(n):
    a[name[i] - 1] = have[i]
    b[name[i] - 1] = want[i]
print(n)
print(*a)
print(*b)
for r in road:
    print(*r)
