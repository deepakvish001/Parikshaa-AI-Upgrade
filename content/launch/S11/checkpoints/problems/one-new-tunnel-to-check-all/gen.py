import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
pools = list(range(1, n + 1))
rng.shuffle(pools)
out = []


def cycle(vs):
    for i in range(len(vs)):
        out.append((vs[i], vs[(i + 1) % len(vs)]))


def path(vs):
    for i in range(len(vs) - 1):
        out.append((vs[i], vs[i + 1]))


if kind == "random":
    for _ in range(m):
        out.append(tuple(rng.sample(pools, 2)))
elif kind == "cycle":
    cycle(pools[: max(2, m)])
elif kind == "path":
    path(pools[: m + 1])
elif kind == "twocycles":
    k = max(2, m // 2)
    cycle(pools[:k])
    cycle(pools[k : 2 * k])
elif kind == "cyclepath":
    k = max(2, m // 2)
    cycle(pools[:k])
    path(pools[k : 2 * k])
elif kind == "twopaths":
    k = max(2, m // 2)
    path(pools[:k])
    path(pools[k : 2 * k])
elif kind == "claw":
    k = max(4, m)
    for x in pools[1:4]:
        out.append((pools[0], x))
    path(pools[3 : k + 1])
elif kind == "clawcycle":
    k = max(4, m // 2)
    for x in pools[1:4]:
        out.append((pools[0], x))
    cycle(pools[4 : 4 + k])
elif kind == "star":
    for x in pools[1 : m + 1]:
        out.append((pools[0], x))
elif kind == "three":
    k = max(2, m // 3)
    cycle(pools[:k])
    cycle(pools[k : 2 * k])
    cycle(pools[2 * k : 3 * k])
elif kind == "none":
    pass
print(n, len(out))
for x, y in out:
    print(x, y)
