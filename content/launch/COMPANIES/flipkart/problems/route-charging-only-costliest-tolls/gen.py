import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**9
roads = []
def chain(cities, lo, hi):
    for x, y in zip(cities, cities[1:]):
        roads.append((x, y, rng.randint(lo, hi)))
def extra(count, lo, hi):
    for _ in range(count):
        x, y = rng.sample(range(1, n + 1), 2)
        roads.append((x, y, rng.randint(lo, hi)))
if kind == "small":
    K = rng.randint(1, 3)
    extra(rng.randint(0, 2 * n + 2), 1, 9)
elif kind == "tree":
    K = rng.randint(1, 3)
    for i in range(2, n + 1):
        roads.append((i, rng.randint(1, i - 1), rng.randint(1, 9)))
    extra(2, 1, 9)
elif kind == "two":
    K = 2
    order = list(range(2, n))
    chain([1] + order + [n], 2, 5)
    roads.append((1, n, rng.randint(6, 12)))
    extra(2, 1, 12)
elif kind == "equal":
    K = rng.randint(1, 4)
    extra(2 * n, 4, 4)
elif kind == "bigk":
    K = rng.randint(n, 1000)
    extra(2 * n, 1, 20)
elif kind == "random":
    K = rng.randint(1, 8)
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    chain(order, 1, top)
    extra(1000 - len(roads), 1, top)
elif kind == "ladder":
    K = rng.randint(2, 20)
    half = n // 2
    for i in range(half):
        roads.append((2 * i + 1, 2 * i + 2, rng.randint(1, top)))
        if i + 1 < half:
            roads.append((2 * i + 1, 2 * i + 3, rng.randint(1, top)))
            roads.append((2 * i + 2, 2 * i + 4, rng.randint(1, top)))
elif kind == "longcheap":
    K = 3
    chain(list(range(1, n + 1)), top // 1000, top // 1000 + 5)
    for _ in range(1000 - len(roads)):
        x, y = sorted(rng.sample(range(1, n + 1), 2))
        roads.append((x, y, rng.randint(top - 10, top)))
elif kind == "maxanswer":
    K = 1000
    chain(list(range(1, n + 1)), top, top)
elif kind == "cut":
    K = 5
    for _ in range(1000):
        x, y = rng.sample(range(1, n), 2)
        roads.append((x, y, rng.randint(1, top)))
else:  # dense
    K = 4
    half = 40
    for _ in range(1000):
        x, y = rng.sample(range(1, half + 1), 2)
        roads.append((x, y, rng.randint(1, top)))
    roads[0] = (half, n, 5)
rng.shuffle(roads)
print(n, len(roads), K)
for road in roads:
    print(*road)
