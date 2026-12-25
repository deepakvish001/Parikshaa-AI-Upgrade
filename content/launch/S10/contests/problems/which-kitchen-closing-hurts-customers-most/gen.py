import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[1]


def show(n, people, kitchens, roads):
    print(n, len(roads), len(kitchens))
    print(*people)
    print(*kitchens)
    for r in roads:
        print(*r)


if kind == "small":
    n = rng.randint(2, A[2])
    m = rng.randint(0, A[3])
    k = rng.randint(1, min(n, A[4]))
    people = arr(n, 0, A[5])
    roads = []
    for _ in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        roads.append((u, v, rng.randint(1, A[6])))
    show(n, people, rng.sample(range(1, n + 1), k), roads)
elif kind == "random":
    n, m, k = 20000, 40000, A[2]
    roads = [(rng.randint(1, n), rng.randint(1, n), rng.randint(1, A[3])) for _ in range(m)]
    show(n, arr(n, 0, 1000), rng.sample(range(1, n + 1), k), roads)
elif kind == "chains":
    n, k = 20000, A[2]
    label = perm(n)
    roads = [(label[i], label[i + 1], 10000) for i in range(n - 1)]
    roads += [(label[i + 1], label[i], 10000) for i in range(n - 1)]
    kitchens = [label[0], label[n - 1]] + [label[i] for i in rng.sample(range(1, n // 50), k - 2)]
    show(n, [1000] * n, kitchens, roads)
elif kind == "hubs":
    n, k = 20000, A[2]
    roads = []
    for v in range(k + 1, n + 1):
        roads.append((rng.randint(1, k), v, rng.randint(1, 100)))
        roads.append((rng.randint(1, k), v, rng.randint(1, 10000)))
    show(n, arr(n, 0, 1000), list(range(1, k + 1)), roads[:40000])
elif kind == "tails":
    n, k = 20000, A[2]
    kitchens = list(range(1, k + 1))
    roads = []
    for v in range(k + 1, n + 1):
        u = rng.randint(1, k) if v <= 2 * k else v - k
        roads.append((u, v, rng.randint(1, 10000)))
    for v in range(k + 1, n + 1):
        if rng.random() < 0.3:
            roads.append((rng.randint(1, n), v, 10000))
    show(n, arr(n, 0, 1000), kitchens, roads)
else:
    n = 20000
    show(n, [1000] * n, list(range(1, n + 1)), [(i, i % n + 1, 10000) for i in range(1, n + 1)] + [(i % n + 1, i, 10000) for i in range(1, n + 1)])
